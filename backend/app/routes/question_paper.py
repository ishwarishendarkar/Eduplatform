from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException
)

import os
import shutil
import random

from app.services.question_bank import (
    extract_questions
)

router = APIRouter(
    prefix="/question-paper",
    tags=["Question Paper"]
)

UPLOAD_DIR = "app/uploads/question_banks"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


@router.post("/upload")
def upload_question_bank(
    file: UploadFile = File(...)
):

    if not file.filename.endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Only PDF files allowed"
        )

    filepath = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(filepath, "wb") as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )

    return {
        "message":
        "Question bank uploaded successfully",
        "filename":
        file.filename
    }


@router.get("/banks")
def get_question_banks():

    files = []

    for file in os.listdir(
        UPLOAD_DIR
    ):

        if file.endswith(".pdf"):

            files.append(file)

    return files


@router.get("/generate/{filename}")
def generate_question_paper(
    filename: str
):

    pdf_path = os.path.join(
        UPLOAD_DIR,
        filename
    )

    if not os.path.exists(
        pdf_path
    ):

        raise HTTPException(
            status_code=404,
            detail="Question bank not found"
        )

    questions = extract_questions(
        pdf_path
    )

    if len(questions) < 10:

        return {
            "message":
            "At least 10 questions required in question bank."
        }

    random.shuffle(
        questions
    )

    section_a = questions[:5]
    section_b = questions[5:8]
    section_c = questions[8:10]

    paper = "QUESTION PAPER\n\n"

    paper += (
        "SECTION A "
        "(5 Questions)\n\n"
    )

    for i, q in enumerate(
        section_a,
        start=1
    ):

        paper += (
            f"{i}. {q}\n\n"
        )

    paper += (
        "\nSECTION B "
        "(3 Questions)\n\n"
    )

    for i, q in enumerate(
        section_b,
        start=6
    ):

        paper += (
            f"{i}. {q}\n\n"
        )

    paper += (
        "\nSECTION C "
        "(2 Questions)\n\n"
    )

    for i, q in enumerate(
        section_c,
        start=9
    ):

        paper += (
            f"{i}. {q}\n\n"
        )

    return {
        "question_paper": paper,
        "source": "rule_based"
    }


@router.get("/")
def test():

    return {
        "message":
        "Rule-Based Question Paper Module Ready"
    }