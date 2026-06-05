from sqlalchemy import (
    Column,
    Integer,
    ForeignKey
)

from app.database import Base


class QuizAttempt(Base):

    __tablename__ = "quiz_attempts"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    student_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    quiz_id = Column(
        Integer,
        ForeignKey("quizs.id")
    )

    score = Column(
        Integer,
        nullable=False
    )

    total_questions = Column(
        Integer,
        nullable=False
    )