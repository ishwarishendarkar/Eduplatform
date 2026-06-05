from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class QuestionPaper(Base):
    __tablename__ = "question_papers"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String)

    generated_questions = Column(Text)