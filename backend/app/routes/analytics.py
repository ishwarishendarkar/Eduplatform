from fastapi import APIRouter
from sqlalchemy import func

from app.database import SessionLocal

from app.models.note import Note
from app.models.quiz import Quiz
from app.models.quiz_attempt import QuizAttempt
from app.models.bookmark import Bookmark

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/dashboard")
def dashboard():

    db = SessionLocal()

    try:

        total_notes = db.query(
            Note
        ).count()

        total_quizzes = db.query(
            Quiz
        ).count()

        total_attempts = db.query(
            QuizAttempt
        ).count()

        total_bookmarks = db.query(
            Bookmark
        ).count()

        avg_score = db.query(
            func.avg(
                QuizAttempt.score
            )
        ).scalar()

        avg_score = (
            round(avg_score, 2)
            if avg_score
            else 0
        )

        most_attempted = db.query(
            QuizAttempt.quiz_id,
            func.count(
                QuizAttempt.quiz_id
            ).label("attempts")
        ).group_by(
            QuizAttempt.quiz_id
        ).order_by(
            func.count(
                QuizAttempt.quiz_id
            ).desc()
        ).first()

        most_attempted_quiz = (
            "No Attempts Yet"
        )

        if most_attempted:

            quiz = db.query(
                Quiz
            ).filter(
                Quiz.id ==
                most_attempted.quiz_id
            ).first()

            if quiz:

                most_attempted_quiz = (
                    quiz.title
                )

        return {

            "total_notes":
            total_notes,

            "total_quizzes":
            total_quizzes,

            "total_quiz_attempts":
            total_attempts,

            "total_bookmarks":
            total_bookmarks,

            "average_score":
            avg_score,

            "most_attempted_quiz":
            most_attempted_quiz
        }

    finally:

        db.close()