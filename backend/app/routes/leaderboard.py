from fastapi import APIRouter
from sqlalchemy import func

from app.database import SessionLocal

from app.models.user import User
from app.models.quiz_attempt import QuizAttempt

router = APIRouter(
    prefix="/leaderboard",
    tags=["Leaderboard"]
)


@router.get("/")
def get_leaderboard():

    db = SessionLocal()

    try:

        results = db.query(
            QuizAttempt.student_id,
            func.max(
                QuizAttempt.score
            ).label("best_score"),
            func.count(
                QuizAttempt.id
            ).label("attempts")
        ).group_by(
            QuizAttempt.student_id
        ).order_by(
            func.max(
                QuizAttempt.score
            ).desc()
        ).all()

        leaderboard = []

        rank = 1

        for row in results:

            student = db.query(
                User
            ).filter(
                User.id ==
                row.student_id
            ).first()

            leaderboard.append({

                "rank":
                rank,

                "student_id":
                row.student_id,

                "student_name":
                student.name
                if student
                else "Unknown",

                "best_score":
                row.best_score,

                "attempts":
                row.attempts

            })

            rank += 1

        return leaderboard

    finally:

        db.close()