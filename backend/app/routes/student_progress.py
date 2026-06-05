from fastapi import APIRouter
from sqlalchemy import func

from app.database import SessionLocal

from app.models.quiz_attempt import QuizAttempt

router = APIRouter(
    prefix="/student-progress",
    tags=["Student Progress"]
)


@router.get("/{student_id}")
def get_progress(
    student_id: int
):

    db = SessionLocal()

    try:

        attempts = db.query(
            QuizAttempt
        ).filter(
            QuizAttempt.student_id ==
            student_id
        ).all()

        if not attempts:

            return {
                "total_attempts": 0,
                "average_score": 0,
                "highest_score": 0,
                "latest_score": 0
            }

        total_attempts = len(
            attempts
        )

        average_score = round(

            sum(
                a.score
                for a in attempts
            ) / total_attempts,

            2

        )

        highest_score = max(
            a.score
            for a in attempts
        )

        latest_score = attempts[
            -1
        ].score

        return {

            "total_attempts":
            total_attempts,

            "average_score":
            average_score,

            "highest_score":
            highest_score,

            "latest_score":
            latest_score

        }

    finally:

        db.close()