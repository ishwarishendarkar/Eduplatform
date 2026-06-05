from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.database import get_db
from app.models.bookmark import Bookmark
from app.models.note import Note

router = APIRouter(
    prefix="/bookmarks",
    tags=["Bookmarks"]
)


# Add Bookmark
@router.post("/")
def add_bookmark(
    user_id: int,
    note_id: int,
    db: Session = Depends(get_db)
):

    note = db.query(Note).filter(
        Note.id == note_id
    ).first()

    if not note:

        raise HTTPException(
            status_code=404,
            detail=f"Note ID {note_id} not found"
        )

    existing = db.query(Bookmark).filter(
        Bookmark.user_id == user_id,
        Bookmark.note_id == note_id
    ).first()

    if existing:

        return {
            "message": "Already bookmarked"
        }

    bookmark = Bookmark(
        user_id=user_id,
        note_id=note_id
    )

    db.add(bookmark)
    db.commit()

    return {
        "message": "Bookmarked successfully"
    }

# Get Bookmarks
@router.get("/{user_id}")
def get_bookmarks(
    user_id: int,
    db: Session = Depends(get_db)
):

    bookmarks = db.query(Bookmark).filter(
        Bookmark.user_id == user_id
    ).all()

    result = []

    for bookmark in bookmarks:

        note = db.query(Note).filter(
            Note.id == bookmark.note_id
        ).first()

        if note:

            result.append({
                "id": note.id,
                "title": note.title,
                "subject": note.subject,
                "filename": note.filename,
                "file_url":
                f"http://127.0.0.1:8000/uploads/{note.filename}"
            })

    return result


# Remove Bookmark
@router.delete("/")
def remove_bookmark(
    user_id: int,
    note_id: int,
    db: Session = Depends(get_db)
):

    bookmark = db.query(Bookmark).filter(
        Bookmark.user_id == user_id,
        Bookmark.note_id == note_id
    ).first()

    if not bookmark:

        raise HTTPException(
            status_code=404,
            detail="Bookmark not found"
        )

    db.delete(bookmark)
    db.commit()

    return {
        "message": "Bookmark removed successfully"
    }