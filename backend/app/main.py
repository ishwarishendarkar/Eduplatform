from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.database import engine, Base

# Models
from app.models.user import User
from app.models.note import Note
from app.models.ai_content import AIContent
from app.models.question_paper import QuestionPaper
from app.models.bookmark import Bookmark
from app.models.quiz import Quiz
from app.models.quiz_question import QuizQuestion
from app.models.quiz_attempt import QuizAttempt

# Routes
from app.routes.auth import router as auth_router
from app.routes.notes import router as notes_router
from app.routes.ai import router as ai_router
from app.routes.bookmarks import router as bookmark_router
from app.routes.question_paper import router as qp_router
from app.routes.quiz import router as quiz_router
from app.routes.quiz_attempt import router as quiz_attempt_router
from app.routes.analytics import router as analytics_router

from app.routes.leaderboard import (
    router as leaderboard_router
)

from app.routes.student_progress import (
    router as student_progress_router
)

from app.utils.auth import get_current_user

Base.metadata.create_all(bind=engine)

app = FastAPI()

# Static Files
app.mount(
    "/uploads",
    StaticFiles(directory="app/uploads"),
    name="uploads"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router)

app.include_router(notes_router)

app.include_router(ai_router)

app.include_router(qp_router)

app.include_router(bookmark_router)

app.include_router(quiz_router)

app.include_router(quiz_attempt_router)

app.include_router(analytics_router)

app.include_router(
    leaderboard_router
)

app.include_router(
    student_progress_router
)


@app.get("/")
def home():

    return {
        "message":
        "Database Connected Successfully"
    }


@app.get("/profile")
def profile(
    current_user: User = Depends(get_current_user)
):

    return {
        "message":
        "Protected route accessed successfully",
        "email":
        current_user.email,
        "role":
        current_user.role
    }