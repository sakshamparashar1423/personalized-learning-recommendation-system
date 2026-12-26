from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Student(Base):
    __tablename__ = "students"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(180), unique=True, nullable=False, index=True)
    password_hash = Column(String(256), nullable=True)
    education = Column(String(120), default="Undergraduate")
    level = Column(String(30), default="Beginner")
    career_goal = Column(String(100), default="Data Scientist")
    interests = Column(Text, default="Python,Data Science,AI")
    learning_style = Column(String(50), default="Mixed")
    daily_minutes = Column(Integer, default=60)

class Course(Base):
    __tablename__ = "courses"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(180), nullable=False)
    description = Column(Text, default="")
    category = Column(String(80), default="Technology")
    difficulty = Column(String(30), default="Beginner")
    instructor = Column(String(120), default="PLRS Learning Team")
    duration_hours = Column(Float, default=4)
    rating = Column(Float, default=4.5)
    skills = Column(Text, default="")
    format = Column(String(50), default="Mixed")
    thumbnail = Column(String(500), default="")
    published = Column(Boolean, default=True)

class Enrollment(Base):
    __tablename__ = "enrollments"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)
    progress = Column(Float, default=0)
    status = Column(String(30), default="in_progress")
    updated_at = Column(DateTime, default=datetime.utcnow)

class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    topic = Column(String(100), nullable=False)
    score = Column(Float, nullable=False)
    total = Column(Integer, default=10)
    created_at = Column(DateTime, default=datetime.utcnow)

class LearningEvent(Base):
    __tablename__ = "learning_events"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)
    event_type = Column(String(40), default="view")
    created_at = Column(DateTime, default=datetime.utcnow)


class ChatMessage(Base):
    __tablename__ = "chat_messages"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False, index=True)
    role = Column(String(20), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
