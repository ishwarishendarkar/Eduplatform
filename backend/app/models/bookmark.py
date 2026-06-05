from sqlalchemy import (
    Column,
    Integer,
    ForeignKey
)

from app.database import Base


class Bookmark(Base):

    __tablename__ = "bookmarks"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    note_id = Column(
        Integer,
        ForeignKey("notes.id")
    )