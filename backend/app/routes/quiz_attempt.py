from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.quiz import Quiz
from app.models.quiz_question import QuizQuestion
from app.models.quiz_attempt import QuizAttempt
from app.models.user import User

router = APIRouter(
    prefix="/quiz-attempt",
    tags=["Quiz Attempt"]
)


@router.post("/submit")
def submit_quiz(
    student_id: int,
    quiz_id: int,
    answers: str,
    db: Session = Depends(get_db)
):

    quiz = db.query(Quiz).filter(
        Quiz.id == quiz_id
    ).first()

    if not quiz:

        raise HTTPException(
            status_code=404,
            detail="Quiz not found"
        )

    questions = db.query(
        QuizQuestion
    ).filter(
        QuizQuestion.quiz_id == quiz_id
    ).all()

    submitted_answers = answers.split(",")

    score = 0

    for index, question in enumerate(questions):

        if index < len(submitted_answers):

            if (
                submitted_answers[index].upper()
                ==
                question.correct_answer.upper()
            ):
                score += 1

    attempt = QuizAttempt(
        student_id=student_id,
        quiz_id=quiz_id,
        score=score,
        total_questions=len(questions)
    )

    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    return {
        "message": "Quiz submitted successfully",
        "score": score,
        "total_questions": len(questions),
        "attempt_id": attempt.id
    }


@router.get("/results/{student_id}")
def get_results(
    student_id: int,
    db: Session = Depends(get_db)
):

    attempts = db.query(
        QuizAttempt
    ).filter(
        QuizAttempt.student_id == student_id
    ).all()

    result = []

    for attempt in attempts:

        quiz = db.query(Quiz).filter(
            Quiz.id == attempt.quiz_id
        ).first()

        result.append({
            "attempt_id": attempt.id,
            "quiz_id": attempt.quiz_id,
            "quiz_title":
            quiz.title if quiz else "Unknown Quiz",
            "score": attempt.score,
            "total_questions":
            attempt.total_questions
        })

    return result


@router.get("/all")
def get_all_attempts(
    db: Session = Depends(get_db)
):

    attempts = db.query(
        QuizAttempt
    ).all()

    result = []

    for attempt in attempts:

        student = db.query(
            User
        ).filter(
            User.id == attempt.student_id
        ).first()

        quiz = db.query(
            Quiz
        ).filter(
            Quiz.id == attempt.quiz_id
        ).first()

        result.append({

            "student_name":
            student.name if student else "Unknown",

            "quiz_title":
            quiz.title if quiz else "Unknown Quiz",

            "score":
            attempt.score,

            "total_questions":
            attempt.total_questions

        })

    return result