import os, re, hmac, hashlib, base64, json, time
import urllib.request
import urllib.error
import time
from google.genai import types
import random
from pydantic import BaseModel
from google import genai
from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI, Depends, HTTPException, Query, Header
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func, inspect, text
from typing import Optional
from .database import Base, engine, get_db
from .models import Student, Course, Enrollment, QuizAttempt, LearningEvent, ChatMessage
from .schemas import StudentUpdate, CourseCreate, QuizCreate, RegisterCreate, LoginCreate, ChatCreate
from .seed import seed
from .recommender import recommend, skill_gap, learning_path

app = FastAPI(title="PLRS API", version="2.0.0", description="Personalized Learning Recommendation System API")
origins = os.getenv("FRONTEND_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
SECRET = os.getenv("PLRS_SECRET_KEY", "change-this-development-secret-before-deployment")

# Passwords use a salted, deliberately expensive scrypt hash. Raw passwords are never stored.
def hash_password(password: str) -> str:
    salt = os.urandom(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return base64.b64encode(salt + digest).decode()

def verify_password(password: str, encoded: str) -> bool:
    try:
        raw = base64.b64decode(encoded.encode()); salt, expected = raw[:16], raw[16:]
        actual = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
        return hmac.compare_digest(actual, expected)
    except Exception: return False

def make_token(student_id: int) -> str:
    header = base64.urlsafe_b64encode(json.dumps({"alg":"HS256","typ":"JWT"}).encode()).decode().rstrip("=")
    payload = base64.urlsafe_b64encode(json.dumps({"sub":str(student_id),"exp":int(time.time())+60*60*24*7}).encode()).decode().rstrip("=")
    body = f"{header}.{payload}"
    sig = base64.urlsafe_b64encode(hmac.new(SECRET.encode(), body.encode(), hashlib.sha256).digest()).decode().rstrip("=")
    return f"{body}.{sig}"

def read_token(token: str) -> int:
    try:
        head, payload, signature = token.split(".")
        body=f"{head}.{payload}"
        expected=base64.urlsafe_b64encode(hmac.new(SECRET.encode(),body.encode(),hashlib.sha256).digest()).decode().rstrip("=")
        if not hmac.compare_digest(signature, expected): raise ValueError()
        data=json.loads(base64.urlsafe_b64decode(payload + "="*((4-len(payload)%4)%4)))
        if int(data["exp"]) < int(time.time()): raise ValueError()
        return int(data["sub"])
    except Exception: raise HTTPException(401, "Session expired or invalid. Please sign in again.")

def current_student(authorization: str = Header(default=""), db: Session = Depends(get_db)) -> Student:
    if not authorization.startswith("Bearer "): raise HTTPException(401, "Please sign in to continue.")
    student=db.query(Student).filter(Student.id==read_token(authorization[7:])).first()
    if not student: raise HTTPException(401, "Account not found. Please sign in again.")
    return student

@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)
    # Lightweight migration for databases created by the earlier PLRS starter.
    columns = {column["name"] for column in inspect(engine).get_columns("students")}
    if "password_hash" not in columns:
        with engine.begin() as connection:
            connection.execute(text("ALTER TABLE students ADD COLUMN password_hash VARCHAR(256)"))
    from .database import SessionLocal
    db=SessionLocal()
    try: seed(db)
    finally: db.close()

def course_dict(c):
    return {"id":c.id,"title":c.title,"description":c.description,"category":c.category,"difficulty":c.difficulty,"instructor":c.instructor,"duration_hours":c.duration_hours,"rating":c.rating,"skills":[x.strip() for x in (c.skills or "").split(",") if x.strip()],"format":c.format}

def student_dict(s):
    return {"id":s.id,"name":s.name,"email":s.email,"education":s.education,"level":s.level,"career_goal":s.career_goal,"interests":[x.strip() for x in (s.interests or "").split(",") if x.strip()],"learning_style":s.learning_style,"daily_minutes":s.daily_minutes}

@app.get("/api/health")
def health(): return {"status":"ok","service":"PLRS API","llm_configured":bool(os.getenv("OPENAI_API_KEY"))}

@app.post("/api/auth/register")
def register(payload:RegisterCreate, db:Session=Depends(get_db)):
    email=payload.email.strip().lower()
    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$",email): raise HTTPException(422,"Enter a valid email address.")
    if db.query(Student).filter(func.lower(Student.email)==email).first(): raise HTTPException(409,"An account with this email already exists. Sign in instead.")
    s=Student(name=payload.name.strip(),email=email,password_hash=hash_password(payload.password),career_goal="Data Scientist",interests="Python,Data Science,AI")
    db.add(s); db.commit(); db.refresh(s)
    return {"access_token":make_token(s.id),"token_type":"bearer","student":student_dict(s)}

@app.post("/api/auth/login")
def login(payload:LoginCreate, db:Session=Depends(get_db)):
    user_id=payload.user_id.strip().lower()
    s=db.query(Student).filter(func.lower(Student.email)==user_id).first()
    if not s or not s.password_hash or not verify_password(payload.password,s.password_hash): raise HTTPException(401,"Incorrect user ID or password.")
    return {"access_token":make_token(s.id),"token_type":"bearer","student":student_dict(s)}

@app.get("/api/student")
def student_profile(student:Student=Depends(current_student)): return student_dict(student)

@app.patch("/api/student")
def update_student(payload:StudentUpdate, db:Session=Depends(get_db), student:Student=Depends(current_student)):
    for k,v in payload.model_dump(exclude_unset=True).items(): setattr(student,k,",".join(v) if k=="interests" and isinstance(v,list) else v)
    db.commit(); db.refresh(student); return student_dict(student)

@app.get("/api/courses")
def list_courses(q:Optional[str]=None,category:Optional[str]=None,difficulty:Optional[str]=None,db:Session=Depends(get_db),student:Student=Depends(current_student)):
    query=db.query(Course).filter(Course.published==True)
    if q: query=query.filter((Course.title.ilike(f"%{q}%"))|(Course.description.ilike(f"%{q}%")))
    if category and category!="All": query=query.filter(Course.category==category)
    if difficulty and difficulty!="All": query=query.filter(Course.difficulty==difficulty)
    return [course_dict(c) for c in query.order_by(Course.rating.desc()).all()]

@app.post("/api/courses")
def create_course(payload:CourseCreate,db:Session=Depends(get_db),student:Student=Depends(current_student)):
    c=Course(**{**payload.model_dump(exclude={"skills"}),"skills":",".join(payload.skills)}); db.add(c); db.commit(); db.refresh(c); return course_dict(c)

@app.get("/api/recommendations")
def recommendations(limit:int=Query(6,ge=1,le=20),db:Session=Depends(get_db),student:Student=Depends(current_student)):
    enrolled={e.course_id for e in db.query(Enrollment).filter(Enrollment.student_id==student.id).all()}
    courses=db.query(Course).filter(Course.published==True).all()
    return [{"course":course_dict(x["course"]),"score":x["score"],"reason":x["reason"],"signals":x["signals"]} for x in recommend(student,courses,enrolled,limit)]

@app.get("/api/skills/gap")
def get_skill_gap(student:Student=Depends(current_student)): return {"career_goal":student.career_goal,"skills":skill_gap(student)}
@app.get("/api/learning-path")
def get_learning_path(student:Student=Depends(current_student)): return {"career_goal":student.career_goal,"level":student.level,"phases":learning_path(student.career_goal,student.level)}

@app.post("/api/enroll/{course_id}")
def enroll(course_id:int,db:Session=Depends(get_db),student:Student=Depends(current_student)):
    c=db.query(Course).filter(Course.id==course_id).first()
    if not c: raise HTTPException(404,"Course not found")
    existing=db.query(Enrollment).filter_by(student_id=student.id,course_id=c.id).first()
    if existing: return {"message":"Already enrolled","enrollment_id":existing.id}
    e=Enrollment(student_id=student.id,course_id=c.id,progress=0,status="in_progress"); db.add(e); db.add(LearningEvent(student_id=student.id,course_id=c.id,event_type="enroll")); db.commit(); return {"message":"Enrollment successful","enrollment_id":e.id}

@app.get("/api/enrollments")
def enrollments(db:Session=Depends(get_db),student:Student=Depends(current_student)):
    rows=db.query(Enrollment,Course).join(Course,Enrollment.course_id==Course.id).filter(Enrollment.student_id==student.id).all()
    return [{"id":e.id,"progress":e.progress,"status":e.status,"course":course_dict(c)} for e,c in rows]

@app.patch("/api/enrollments/{enrollment_id}")
def update_progress(enrollment_id:int,progress:float=Query(...,ge=0,le=100),db:Session=Depends(get_db),student:Student=Depends(current_student)):
    e=db.query(Enrollment).filter_by(id=enrollment_id,student_id=student.id).first()
    if not e: raise HTTPException(404,"Enrollment not found")
    e.progress=progress; e.status="completed" if progress>=100 else "in_progress"; e.updated_at=func.now(); db.commit(); return {"id":e.id,"progress":e.progress,"status":e.status}

@app.post("/api/quizzes")
def submit_quiz(payload:QuizCreate,db:Session=Depends(get_db),student:Student=Depends(current_student)):
    attempt=QuizAttempt(student_id=student.id,topic=payload.topic,score=payload.score,total=payload.total); db.add(attempt); db.commit(); db.refresh(attempt); return {"id":attempt.id,"topic":attempt.topic,"score":attempt.score,"total":attempt.total}

@app.get("/api/analytics")
def analytics(db:Session=Depends(get_db),student:Student=Depends(current_student)):
    enrolls=db.query(Enrollment).filter_by(student_id=student.id).all(); quizzes=db.query(QuizAttempt).filter_by(student_id=student.id).all(); completed=sum(1 for e in enrolls if e.status=="completed"); avg=round(sum(q.score for q in quizzes)/len(quizzes),1) if quizzes else 0
    return {"enrolled":len(enrolls),"completed":completed,"learning_hours":round(sum((e.progress or 0)/100*5 for e in enrolls),1),"average_quiz_score":avg,"completion_rate":round(completed/max(1,len(enrolls))*100,1),"weekly_activity":[{"day":d,"minutes":m} for d,m in [("Mon",35),("Tue",50),("Wed",25),("Thu",65),("Fri",40),("Sat",75),("Sun",30)]]}

@app.get("/api/quizzes")
def quiz_history(db:Session=Depends(get_db),student:Student=Depends(current_student)):
    return [{"id":q.id,"topic":q.topic,"score":q.score,"total":q.total,"created_at":q.created_at.isoformat()} for q in db.query(QuizAttempt).filter_by(student_id=student.id).order_by(QuizAttempt.created_at.desc()).all()]

@app.get("/api/chat/history")
def chat_history(db:Session=Depends(get_db),student:Student=Depends(current_student)):
    rows=db.query(ChatMessage).filter_by(student_id=student.id).order_by(ChatMessage.created_at.asc()).all()
    return [{"role":m.role,"content":m.content} for m in rows]




@app.post("/api/chat")
def chat(
    payload: ChatCreate,
    db: Session = Depends(get_db),
    student: Student = Depends(current_student)
):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(503, "Gemini API key missing.")

    try:
        client = genai.Client(
    api_key=api_key,
    http_options=types.HttpOptions(
        timeout=120000
    )
)

        prompt = (
            "You are PLRS Learning Companion, a helpful and concise tutor. "
            "Answer in simple Hinglish. Give direct, accurate answers. "
            "Use short explanations and examples only when useful. "
            "Avoid unnecessary introductions.\n"
            f"Student: {student.name}\n"
            f"Career goal: {student.career_goal}\n"
            f"Level: {student.level}\n"
            f"Interests: {student.interests}\n"
            f"Question: {payload.message}"
        )
        start_time = time.time()

        response = client.interactions.create(
            model="gemini-3.5-flash-lite",
            input=prompt,
            generation_config={"max_output_tokens": 1800},
            timeout=28,
            automatic_continuation=False
        )

        answer = response.output_text or (
            "Study material generate nahi ho paya. Please try again."
        )

        print(f"Chat response time: {time.time() - start_time:.2f} seconds")

    except Exception as exc:
        print("GEMINI CHAT ERROR:", repr(exc))
        raise HTTPException(
            status_code=502,
            detail="AI Assistant abhi respond nahi kar pa raha. Please try again."
        )

    db.add(ChatMessage(student_id=student.id, role="user", content=payload.message))
    db.add(ChatMessage(student_id=student.id, role="assistant", content=answer))
    db.commit()

    return {"answer": answer, "mode": "llm", "model": "gemini-3.8-flash"}


class StudyMaterialCreate(BaseModel):
    topic: str
    course_title: str
    level: str = "Beginner"
class CodeRunRequest(BaseModel):
    language: str
    source_code: str
    stdin: str = ""

@app.post("/api/run-code")
def run_code(
    payload: CodeRunRequest,
    student: Student = Depends(current_student)
):
    language_versions = {
        "python": "3.12.0",
        "java": "15.0.2",
        "c": "10.2.0",
        "c++": "10.2.0"
    }

    extensions = {
        "python": "py",
        "java": "java",
        "c": "c",
        "c++": "cpp"
    }

    language = payload.language.lower().strip()

    if language not in language_versions:
        raise HTTPException(400, "Unsupported programming language.")

    if not payload.source_code.strip():
        raise HTTPException(400, "Please write some code.")

    if len(payload.source_code) > 20000:
        raise HTTPException(413, "Code is too long.")

    data = {
        "language": language,
        "version": language_versions[language],
        "files": [{
            "name": f"main.{extensions[language]}",
            "content": payload.source_code
        }],
        "stdin": payload.stdin,
        "run_timeout": 3000,
        "compile_timeout": 10000
    }

    try:
        req = urllib.request.Request(
            "http://127.0.0.1:2000/api/v2/execute",
            data=json.dumps(data).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST"
        )

        with urllib.request.urlopen(req, timeout=20) as response:
            result = json.loads(response.read().decode("utf-8"))

        compile_result = result.get("compile") or {}
        run_result = result.get("run") or {}

        return {
            "stdout": run_result.get("stdout") or "",
            "stderr": run_result.get("stderr") or "",
            "compile_output": (
                compile_result.get("stdout") or ""
            ) + (
                compile_result.get("stderr") or ""
            ),
            "status": (
                "Accepted" if run_result.get("code") == 0
                else "Runtime Error"
            ),
            "time": run_result.get("time"),
            "memory": run_result.get("memory")
        }

    except Exception as exc:
        print("PISTON ERROR:", repr(exc))
        raise HTTPException(
            502,
            "Code execution service unavailable."
        ) from exc

   
@app.post("/api/study-material")
def generate_study_material(
    payload: StudyMaterialCreate,
    student: Student = Depends(current_student)
):
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise HTTPException(503, "Gemini API key missing.")

    prompt = f"""
You are an expert PLRS programming teacher.

Create concise, accurate study material in very simple Hinglish.

Student: {student.name}
Course: {payload.course_title}
Topic: {payload.topic}
Level: {payload.level}

Keep the complete response under 700 words.
Use clear headings, bullet points and short explanations.

Include all 10 sections:
1. Topic Introduction
2. Detailed Notes
3. Daily-life Analogy
4. Important Concepts and Syntax
5. Two Practical Code Examples with explanations
6. Real-world Applications
7. Common Mistakes and Solutions
8. Three Practice Questions with Answers
9. One Mini Project with steps
10. Quick Revision Summary

Rules:
- Explain technical terms in easy Hindi.
- Keep programming keywords in English.
- Code must be correct and runnable.
- Avoid repetition and unnecessary introduction.
- Make every section specific to the requested topic.
"""

    try:
        client = genai.Client(api_key=api_key)

        start_time = time.time()

        response = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=prompt,
    config={
        "max_output_tokens": 1200,
        "temperature": 0.3
    }
)

        answer = response.text or (
            "Study material generate nahi ho paya. Please try again."
        )
        print(
            f"Study material response time: {time.time() - start_time:.2f} seconds"
        )

        return {
            "content": answer,
            "topic": payload.topic,
            "course_title": payload.course_title,
            "model": "gemini-3.8-flash"
        }

    except Exception as exc:
        print("STUDY MATERIAL ERROR:", repr(exc))
        raise HTTPException(
            status_code=502,
            detail="Study material generate karne mein problem aayi. Please try again."
        ) from exc
