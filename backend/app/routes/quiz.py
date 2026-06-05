from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.quiz import Quiz
from app.models.quiz_question import QuizQuestion

router = APIRouter(
    prefix="/quiz",
    tags=["Quiz"]
)


@router.post("/create")
def create_quiz(
    title: str,
    teacher_id: int,
    db: Session = Depends(get_db)
):

    quiz = Quiz(
        title=title,
        teacher_id=teacher_id
    )

    db.add(quiz)
    db.commit()
    db.refresh(quiz)

    return {
        "message": "Quiz created",
        "quiz_id": quiz.id
    }


@router.post("/{quiz_id}/question")
def add_question(
    quiz_id: int,
    question: str,
    option_a: str,
    option_b: str,
    option_c: str,
    option_d: str,
    correct_answer: str,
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

    new_question = QuizQuestion(
        quiz_id=quiz_id,
        question=question,
        option_a=option_a,
        option_b=option_b,
        option_c=option_c,
        option_d=option_d,
        correct_answer=correct_answer
    )

    db.add(new_question)
    db.commit()

    return {
        "message": "Question added"
    }


@router.get("/")
def get_quizzes(
    db: Session = Depends(get_db)
):

    quizzes = db.query(Quiz).all()

    return quizzes


@router.get("/{quiz_id}")
def get_quiz(
    quiz_id: int,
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

    return {
        "quiz": quiz,
        "questions": questions
    }