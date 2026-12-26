from pydantic import BaseModel, Field
from typing import Optional, List

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    education: Optional[str] = None
    level: Optional[str] = None
    career_goal: Optional[str] = None
    interests: Optional[List[str]] = None
    learning_style: Optional[str] = None
    daily_minutes: Optional[int] = Field(default=None, ge=10, le=600)

class CourseCreate(BaseModel):
    title: str
    description: str = ""
    category: str = "Technology"
    difficulty: str = "Beginner"
    instructor: str = "PLRS Learning Team"
    duration_hours: float = 4
    rating: float = 4.5
    skills: List[str] = []
    format: str = "Mixed"

class QuizCreate(BaseModel):
    topic: str
    score: float = Field(ge=0, le=100)
    total: int = Field(default=10, ge=1)


class RegisterCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=180)
    password: str = Field(min_length=8, max_length=128)

class LoginCreate(BaseModel):
    user_id: str = Field(min_length=3, max_length=180)
    password: str = Field(min_length=1, max_length=128)

class ChatCreate(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
