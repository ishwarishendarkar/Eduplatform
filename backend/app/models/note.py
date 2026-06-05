from sqlalchemy import Column, Integer, String, ForeignKey
from app.database import Base

class Note(Base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    subject = Column(String, nullable=False)

    filename = Column(String, nullable=False)

    teacher_id = Column(
        Integer,
        ForeignKey("users.id")
    )