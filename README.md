# Personalized Learning Recommendation System (PLRS)

An AI-assisted adaptive learning platform with account-based learner profiles, personalized recommendations, saved learning progress, and an LLM-powered study assistant.

## Features
- React + TypeScript + Vite + Tailwind responsive dashboard
- FastAPI backend with SQLAlchemy and SQLite persistence
- Registration, login, logout, salted scrypt password hashing, and signed bearer sessions
- Per-account profile, enrollment, progress, quiz, and assistant-chat history
- Hybrid course recommendations using TF-IDF/cosine similarity and profile-fit signals
- Career skill-gap analysis and learning-roadmap generation
- OpenAI-powered study assistant grounded in the learner's career goal, roadmap, enrolled courses, and progress
- Existing local SQLite databases receive a small migration for the password field

## Technology
- Frontend: React, TypeScript, Tailwind, Recharts, Lucide
- Backend: Python, FastAPI, SQLAlchemy, scikit-learn, OpenAI Python SDK
- Database: SQLite by default; PostgreSQL can be configured with `DATABASE_URL`

## Run locally

### 1. Backend
Open a terminal in the project folder:

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# Windows Command Prompt:
.venv\Scripts\activate.bat
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
```

Create your backend environment file:

```bash
# Windows
copy .env.example .env
# macOS/Linux
cp .env.example .env
```

Edit `backend/.env` and set:

```env
PLRS_SECRET_KEY=replace-with-a-long-random-secret
OPENAI_API_KEY=your-openai-api-key
OPENAI_MODEL=gpt-4o-mini
```

Then start the API:

```bash
uvicorn app.main:app --reload
```

API docs: http://127.0.0.1:8000/docs

### 2. Frontend
Open a second terminal in the project folder:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Accounts and saved learner data
- Select **Create an account** to register with your name, email (used as the user ID), and a password of at least 8 characters.
- Sign in later with the same email and password. Your profile, enrollments, course progress, quiz attempts, and AI tutor conversations are saved in the local database and separated by account.
- Passwords are stored as salted scrypt hashes, not plain text.
- Existing local demo databases can still sign in to the original Maya Sharma profile with `maya.demo@plrs.local` / `MayaDemo123!`; this preserves access to that profile's existing local progress. This is a public demo credential—do not use it in a deployed environment.

## AI tutor setup
The AI Study Assistant calls the OpenAI API from the backend. It uses the signed-in learner's current career goal (Data Scientist by default), skill level, interests, active courses, progress, and roadmap to tailor explanations and study guidance. The assistant's conversation history is stored per learner.

Keep `OPENAI_API_KEY` in `backend/.env`. **Never put the key in frontend code or commit the `.env` file.** Without a key, the chat endpoint returns a setup message instead of pretending to generate an AI answer. The model can be changed using `OPENAI_MODEL`.

## PostgreSQL (optional)
Set `DATABASE_URL` in `backend/.env`, for example:

```env
DATABASE_URL=postgresql+psycopg://username:password@localhost:5432/plrs
```

Install the driver with `pip install "psycopg[binary]"`.

## Production notes
This is a local project/demo, not a production identity service. Before deployment, add email verification, password reset, refresh-token/session revocation, stricter rate limiting, audit logging, backups, privacy/consent controls, HTTPS, and a reviewed authentication/session implementation. Change the demo secret and remove/disable the public Maya demo account. Do not treat seeded demonstration metrics as real student outcomes.
