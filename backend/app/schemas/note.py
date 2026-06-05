from pydantic import BaseModel

class NoteResponse(BaseModel):
    id: int
    title: str
    subject: str
    filename: str

    class Config:
        from_attributes = True