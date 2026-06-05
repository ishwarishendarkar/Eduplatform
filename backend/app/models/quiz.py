from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey
)

from app.database import Base


class Quiz(Base):

    __tablename__ = "quizs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    title = Column(
        String,
        nullable=False
    )

    teacher_id = Column(
        Integer,
        ForeignKey("users.id")
    )