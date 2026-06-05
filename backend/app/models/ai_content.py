from sqlalchemy import (
    Column,
    Integer,
    Text,
    ForeignKey
)

from app.database import Base


class AIContent(Base):

    __tablename__ = "ai_content"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    note_id = Column(
        Integer,
        ForeignKey("notes.id"),
        unique=True
    )

    summary = Column(Text)

    quiz = Column(Text)

    question_paper = Column(Text)