from fastapi import APIRouter, HTTPException

from app.database import SessionLocal
from app.models.note import Note
from app.models.ai_content import AIContent

from app.services.pdf_summary import extract_text_from_pdf

import google.generativeai as genai
from google.api_core.exceptions import ResourceExhausted
from fastapi.responses import FileResponse
from pydantic import BaseModel

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)

import tempfile
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)
class PDFContent(BaseModel):

    content: str

@router.get("/summary/{note_id}")
def generate_summary(note_id: int):

    db = SessionLocal()

    try:

        note = db.query(Note).filter(
            Note.id == note_id
        ).first()

        if not note:
            raise HTTPException(
                status_code=404,
                detail="Note not found"
            )

        saved = db.query(AIContent).filter(
            AIContent.note_id == note_id
        ).first()

        if saved and saved.summary:
            return {
                "summary": saved.summary,
                "source": "database"
            }

        pdf_path = f"app/uploads/{note.filename}"

        text = extract_text_from_pdf(
            pdf_path
        )

        if not text.strip():
            return {
                "summary":
                "No extractable text found in this PDF."
            }

        model = genai.GenerativeModel(
            "gemini-2.5-flash"
        )

        response = model.generate_content(
            f"""
            Summarize the following study material
            in student-friendly bullet points.

            {text}
            """
        )

        if not saved:

            saved = AIContent(
                note_id=note_id,
                summary=response.text
            )

            db.add(saved)

        else:

            saved.summary = response.text

        db.commit()

        return {
            "summary": response.text,
            "source": "gemini"
        }

    except ResourceExhausted:

        return {
            "summary":
            "Gemini API quota exceeded. Please wait 1 minute and try again."
        }

    except Exception as e:

        return {
            "summary":
            f"Error: {str(e)}"
        }

    finally:

        db.close()


@router.get("/quiz/{note_id}")
def generate_quiz(note_id: int):

    db = SessionLocal()

    try:

        note = db.query(Note).filter(
            Note.id == note_id
        ).first()

        if not note:

            raise HTTPException(
                status_code=404,
                detail="Note not found"
            )

        saved = db.query(AIContent).filter(
            AIContent.note_id == note_id
        ).first()

        if saved and saved.quiz:

            return {
                "quiz": saved.quiz,
                "source": "database"
            }

        pdf_path = f"app/uploads/{note.filename}"

        text = extract_text_from_pdf(
            pdf_path
        )

        if not text.strip():

            return {
                "quiz":
                "No extractable text found in this PDF."
            }

        model = genai.GenerativeModel(
            "gemini-2.5-flash"
        )

        response = model.generate_content(
            f"""
            Create 5 multiple-choice questions
            from the following study material.

            Format:

            Question:
            A)
            B)
            C)
            D)

            Correct Answer:

            Study Material:

            {text}
            """
        )

        if not saved:

            saved = AIContent(
                note_id=note_id,
                quiz=response.text
            )

            db.add(saved)

        else:

            saved.quiz = response.text

        db.commit()

        return {
            "quiz": response.text,
            "source": "gemini"
        }

    except ResourceExhausted:

        return {
            "quiz":
            "Gemini API quota exceeded. Please wait 1 minute and try again."
        }

    except Exception as e:

        return {
            "quiz":
            f"Error: {str(e)}"
        }

    finally:

        db.close()


@router.get("/question-paper/{note_id}")
def generate_question_paper(note_id: int):

    db = SessionLocal()

    try:

        note = db.query(Note).filter(
            Note.id == note_id
        ).first()

        if not note:

            raise HTTPException(
                status_code=404,
                detail="Note not found"
            )

        saved = db.query(AIContent).filter(
            AIContent.note_id == note_id
        ).first()

        if (
            saved
            and
            saved.question_paper
        ):

            return {
                "question_paper":
                saved.question_paper,
                "source":
                "database"
            }

        pdf_path = f"app/uploads/{note.filename}"

        text = extract_text_from_pdf(
            pdf_path
        )

        if not text.strip():

            return {
                "question_paper":
                "No extractable text found in this PDF."
            }

        model = genai.GenerativeModel(
            "gemini-2.5-flash"
        )

        response = model.generate_content(
            f"""
            Create a university-style question paper.

            SECTION A
            5 short questions

            SECTION B
            3 medium questions

            SECTION C
            2 long questions

            Generate questions only from the following study material:

            {text}
            """
        )

        if not saved:

            saved = AIContent(
                note_id=note_id,
                question_paper=response.text
            )

            db.add(saved)

        else:

            saved.question_paper = (
                response.text
            )

        db.commit()

        return {
            "question_paper":
            response.text,
            "source":
            "gemini"
        }

    except ResourceExhausted:

        return {
            "question_paper":
            "Gemini API quota exceeded. Please wait 1 minute and try again."
        }

    except Exception as e:

        return {
            "question_paper":
            f"Error: {str(e)}"
        }

    finally:

        db.close()
@router.post("/download-summary-pdf")
def download_summary_pdf(
    data: PDFContent
):

    temp_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".pdf"
    )

    doc = SimpleDocTemplate(
        temp_file.name
    )

    styles = getSampleStyleSheet()

    elements = [

        Paragraph(
            "AI Summary",
            styles["Title"]
        ),

        Spacer(1, 12),

        Paragraph(
            data.content.replace(
                "\n",
                "<br/>"
            ),
            styles["BodyText"]
        )

    ]

    doc.build(elements)

    return FileResponse(
        temp_file.name,
        filename="AI_Summary.pdf",
        media_type="application/pdf"
    )


@router.post("/download-quiz-pdf")
def download_quiz_pdf(
    data: PDFContent
):

    temp_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".pdf"
    )

    doc = SimpleDocTemplate(
        temp_file.name
    )

    styles = getSampleStyleSheet()

    elements = [

        Paragraph(
            "AI Quiz",
            styles["Title"]
        ),

        Spacer(1, 12),

        Paragraph(
            data.content.replace(
                "\n",
                "<br/>"
            ),
            styles["BodyText"]
        )

    ]

    doc.build(elements)

    return FileResponse(
        temp_file.name,
        filename="AI_Quiz.pdf",
        media_type="application/pdf"
    )


@router.post("/download-question-paper-pdf")
def download_question_paper_pdf(
    data: PDFContent
):

    temp_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".pdf"
    )

    doc = SimpleDocTemplate(
        temp_file.name
    )

    styles = getSampleStyleSheet()

    elements = [

        Paragraph(
            "AI Question Paper",
            styles["Title"]
        ),

        Spacer(1, 12),

        Paragraph(
            data.content.replace(
                "\n",
                "<br/>"
            ),
            styles["BodyText"]
        )

    ]

    doc.build(elements)

    return FileResponse(
        temp_file.name,
        filename="AI_Question_Paper.pdf",
        media_type="application/pdf"
    )