import os
import sqlite3
import json
import secrets
import bcrypt
import jwt
from datetime import datetime, timedelta, timezone
from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "digitalenforcers.db")
SECRET_KEY = os.environ.get("DIGITALENFORCERS_SECRET", "digitalenforcers-dev-secret-change-me")
ALGORITHM = "HS256"
TOKEN_EXPIRE_DAYS = 7
PASS_SCORE = 0.75

app = FastAPI(title="Digital Enforcers API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    c = conn.cursor()
    c.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)
    c.execute("""
        CREATE TABLE IF NOT EXISTS progress (
            user_id INTEGER PRIMARY KEY,
            completed_lessons TEXT NOT NULL DEFAULT '[]',
            quiz_scores TEXT NOT NULL DEFAULT '{}',
            checklist TEXT NOT NULL DEFAULT '{}',
            last_quiz_index INTEGER NOT NULL DEFAULT 0,
            xp INTEGER NOT NULL DEFAULT 0,
            level INTEGER NOT NULL DEFAULT 1,
            badges TEXT NOT NULL DEFAULT '[]',
            streak INTEGER NOT NULL DEFAULT 0,
            last_active TEXT,
            game_wins TEXT NOT NULL DEFAULT '{}',
            updated_at TEXT NOT NULL,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    """)
    c.execute("""
        CREATE TABLE IF NOT EXISTS certificates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            code TEXT UNIQUE NOT NULL,
            score INTEGER NOT NULL,
            total INTEGER NOT NULL,
            issued_at TEXT NOT NULL,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    """)
    conn.commit()
    conn.close()


init_db()


def create_token(user_id: int, username: str) -> str:
    payload = {
        "sub": str(user_id),
        "username": username,
        "exp": datetime.now(timezone.utc) + timedelta(days=TOKEN_EXPIRE_DAYS),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def get_current_user(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    conn = get_db()
    row = conn.execute("SELECT id, username, email, created_at FROM users WHERE id = ?", (int(payload["sub"]),)).fetchone()
    conn.close()
    if not row:
        raise HTTPException(status_code=401, detail="User not found")
    return dict(row)


class RegisterIn(BaseModel):
    username: str
    email: str
    password: str


class LoginIn(BaseModel):
    username: str
    password: str


class ProgressIn(BaseModel):
    completedLessons: list = []
    quizScores: dict = {}
    checklist: dict = {}
    lastQuizIndex: int = 0
    xp: int = 0
    level: int = 1
    badges: list = []
    streak: int = 0
    lastActiveDate: str = None
    gameWins: dict = {}


class ExamIn(BaseModel):
    score: int
    total: int


@app.post("/api/auth/register")
def register(data: RegisterIn):
    username = data.username.strip()
    email = data.email.strip().lower()
    password = data.password
    if len(username) < 3:
        raise HTTPException(status_code=400, detail="Username must be at least 3 characters")
    if len(password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")
    if "@" not in email:
        raise HTTPException(status_code=400, detail="Invalid email")
    pw_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    conn = get_db()
    try:
        cur = conn.execute(
            "INSERT INTO users (username, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
            (username, email, pw_hash, datetime.now(timezone.utc).isoformat()),
        )
        user_id = cur.lastrowid
        conn.execute(
            "INSERT INTO progress (user_id, updated_at) VALUES (?, ?)",
            (user_id, datetime.now(timezone.utc).isoformat()),
        )
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        raise HTTPException(status_code=400, detail="Username or email already exists")
    conn.close()
    token = create_token(user_id, username)
    return {"token": token, "user": {"id": user_id, "username": username, "email": email}}


@app.post("/api/auth/login")
def login(data: LoginIn):
    ident = data.username.strip()
    conn = get_db()
    row = conn.execute(
        "SELECT id, username, email, password_hash FROM users WHERE username = ? OR email = ?",
        (ident, ident.lower()),
    ).fetchone()
    conn.close()
    if not row or not bcrypt.checkpw(data.password.encode(), row["password_hash"].encode()):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token(row["id"], row["username"])
    return {"token": token, "user": {"id": row["id"], "username": row["username"], "email": row["email"]}}


@app.get("/api/auth/me")
def me(user=Depends(get_current_user)):
    return {"user": user}


@app.get("/api/progress")
def get_progress(user=Depends(get_current_user)):
    conn = get_db()
    row = conn.execute(
        "SELECT completed_lessons, quiz_scores, checklist, last_quiz_index, xp, level, badges, streak, last_active, game_wins, updated_at FROM progress WHERE user_id = ?",
        (user["id"],),
    ).fetchone()
    conn.close()
    if not row:
        return {"completedLessons": [], "quizScores": {}, "checklist": {}, "lastQuizIndex": 0}
    return {
        "completedLessons": json.loads(row["completed_lessons"]),
        "quizScores": json.loads(row["quiz_scores"]),
        "checklist": json.loads(row["checklist"]),
        "lastQuizIndex": row["last_quiz_index"],
        "xp": row["xp"],
        "level": row["level"],
        "badges": json.loads(row["badges"]),
        "streak": row["streak"],
        "lastActiveDate": row["last_active"],
        "gameWins": json.loads(row["game_wins"]),
        "updatedAt": row["updated_at"],
    }


@app.put("/api/progress")
def put_progress(data: ProgressIn, user=Depends(get_current_user)):
    conn = get_db()
    conn.execute(
        """INSERT INTO progress (user_id, completed_lessons, quiz_scores, checklist, last_quiz_index, xp, level, badges, streak, last_active, game_wins, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(user_id) DO UPDATE SET
             completed_lessons=excluded.completed_lessons,
             quiz_scores=excluded.quiz_scores,
             checklist=excluded.checklist,
             last_quiz_index=excluded.last_quiz_index,
             xp=excluded.xp,
             level=excluded.level,
             badges=excluded.badges,
             streak=excluded.streak,
             last_active=excluded.last_active,
             game_wins=excluded.game_wins,
             updated_at=excluded.updated_at""",
        (
            user["id"],
            json.dumps(data.completedLessons),
            json.dumps(data.quizScores),
            json.dumps(data.checklist),
            data.lastQuizIndex,
            data.xp,
            data.level,
            json.dumps(data.badges),
            data.streak,
            data.lastActiveDate,
            json.dumps(data.gameWins),
            datetime.now(timezone.utc).isoformat(),
        ),
    )
    conn.commit()
    conn.close()
    return {"ok": True}


@app.post("/api/exam/submit")
def submit_exam(data: ExamIn, user=Depends(get_current_user)):
    total = max(1, int(data.total))
    score = int(data.score)
    ratio = score / total
    passed = ratio >= PASS_SCORE
    code = None
    issued_at = None
    if passed:
        code = "DE-" + secrets.token_hex(4).upper()
        issued_at = datetime.now(timezone.utc).isoformat()
        conn = get_db()
        conn.execute(
            "INSERT INTO certificates (user_id, code, score, total, issued_at) VALUES (?, ?, ?, ?, ?)",
            (user["id"], code, score, total, issued_at),
        )
        conn.commit()
        conn.close()
    return {
        "passed": passed,
        "score": score,
        "total": total,
        "ratio": ratio,
        "certificate": {"code": code, "score": score, "total": total, "issued_at": issued_at, "username": user["username"]} if passed else None,
    }


@app.get("/api/certificates")
def list_certificates(user=Depends(get_current_user)):
    conn = get_db()
    rows = conn.execute(
        "SELECT code, score, total, issued_at FROM certificates WHERE user_id = ? ORDER BY issued_at DESC",
        (user["id"],),
    ).fetchall()
    conn.close()
    return {"certificates": [dict(r) for r in rows]}


@app.get("/api/leaderboard")
def leaderboard():
    conn = get_db()
    rows = conn.execute("""
        SELECT u.username, p.completed_lessons, p.xp
        FROM users u JOIN progress p ON u.id = p.user_id
        ORDER BY p.xp DESC, p.updated_at DESC
        LIMIT 20
    """).fetchall()
    conn.close()
    out = []
    for r in rows:
        try:
            cl = json.loads(r["completed_lessons"])
        except Exception:
            cl = []
        out.append({"username": r["username"], "completed": len(cl), "xp": r["xp"]})
    out.sort(key=lambda x: (x["xp"], x["completed"]), reverse=True)
    return {"leaderboard": out[:10]}


app.mount("/", StaticFiles(directory=BASE_DIR, html=True), name="static")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)