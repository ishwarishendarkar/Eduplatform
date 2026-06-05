from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.database import get_db
from app.models.note import Note
from app.models.ai_content import AIContent

import os
import shutil

router = APIRouter(
    prefix="/notes",
    tags=["Notes"]
)

UPLOAD_DIR = "app/uploads"


# Upload Note
@router.post("/upload")
def upload_note(
    title: str = Form(...),
    subject: str = Form(...),
    teacher_id: int = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    if not file.filename.endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    os.makedirs(
        UPLOAD_DIR,
        exist_ok=True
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

    new_note = Note(
        title=title,
        subject=subject,
        filename=file.filename,
        teacher_id=teacher_id
    )

    db.add(new_note)
    db.commit()
    db.refresh(new_note)

    return {
        "message": "Note uploaded successfully",
        "note_id": new_note.id
    }


# Get All Notes
@router.get("/")
def get_notes(
    db: Session = Depends(get_db)
):

    notes = db.query(Note).all()

    return [
        {
            "id": note.id,
            "title": note.title,
            "subject": note.subject,
            "filename": note.filename,
            "teacher_id": note.teacher_id,
            "file_url":
            f"http://127.0.0.1:8000/uploads/{note.filename}"
        }
        for note in notes
    ]


# Search Notes
@router.get("/search/")
def search_notes(
    query: str,
    db: Session = Depends(get_db)
):

    notes = db.query(Note).filter(
        Note.title.ilike(f"%{query}%")
    ).all()

    return [
        {
            "id": note.id,
            "title": note.title,
            "subject": note.subject,
            "filename": note.filename,
            "teacher_id": note.teacher_id,
            "file_url":
            f"http://127.0.0.1:8000/uploads/{note.filename}"
        }
        for note in notes
    ]


# Filter By Subject
@router.get("/subject/")
def filter_by_subject(
    subject: str,
    db: Session = Depends(get_db)
):

    notes = db.query(Note).filter(
        Note.subject.ilike(subject)
    ).all()

    return [
        {
            "id": note.id,
            "title": note.title,
            "subject": note.subject,
            "filename": note.filename,
            "teacher_id": note.teacher_id,
            "file_url":
            f"http://127.0.0.1:8000/uploads/{note.filename}"
        }
        for note in notes
    ]


# Get Single Note
@router.get("/{note_id}")
def get_note(
    note_id: int,
    db: Session = Depends(get_db)
):

    note = db.query(Note).filter(
        Note.id == note_id
    ).first()

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found"
        )

    return {
        "id": note.id,
        "title": note.title,
        "subject": note.subject,
        "filename": note.filename,
        "teacher_id": note.teacher_id,
        "file_url":
        f"http://127.0.0.1:8000/uploads/{note.filename}"
    }


# Update Note
@router.put("/{note_id}")
def update_note(
    note_id: int,
    title: str = Form(...),
    subject: str = Form(...),
    db: Session = Depends(get_db)
):

    note = db.query(Note).filter(
        Note.id == note_id
    ).first()

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found"
        )

    note.title = title
    note.subject = subject

    db.commit()
    db.refresh(note)

    return {
        "message": "Note updated successfully"
    }


# Delete Note
@router.delete("/{note_id}")
def delete_note(
    note_id: int,
    db: Session = Depends(get_db)
):

    note = db.query(Note).filter(
        Note.id == note_id
    ).first()

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found"
        )

    ai_content = db.query(AIContent).filter(
        AIContent.note_id == note_id
    ).first()

    if ai_content:
        db.delete(ai_content)

    filepath = os.path.join(
        UPLOAD_DIR,
        note.filename
    )

    if os.path.exists(filepath):
        os.remove(filepath)

    db.delete(note)

    db.commit()

    return {
        "message": "Note deleted successfully"
    }