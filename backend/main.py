from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
import sqlite3, hashlib, jwt, datetime, os

app = FastAPI()
SECRET = "supersecretkey"
DB = "users.db"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://my-app-frontend-zza7.onrender.com"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── DB setup ──────────────────────────────────────────────
def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    db = get_db()
    db.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)
    # seed a demo user  demo / demo123
    try:
        db.execute("INSERT INTO users (username, password) VALUES (?, ?)",
                   ("demo", hashlib.sha256("demo123".encode()).hexdigest()))
        db.commit()
    except:
        pass

init_db()

# ── Helpers ───────────────────────────────────────────────
def hash_pw(pw: str) -> str:
    return hashlib.sha256(pw.encode()).hexdigest()

def make_token(username: str) -> str:
    payload = {
        "sub": username,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=8)
    }
    return jwt.encode(payload, SECRET, algorithm="HS256")

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(HTTPBearer())):
    try:
        payload = jwt.decode(credentials.credentials, SECRET, algorithms=["HS256"])
        return payload["sub"]
    except:
        raise HTTPException(status_code=401, detail="Invalid token")

# ── Schemas ───────────────────────────────────────────────
class AuthPayload(BaseModel):
    username: str
    password: str

# ── Routes ───────────────────────────────────────────────
@app.post("/register")
def register(body: AuthPayload):
    db = get_db()
    try:
        db.execute("INSERT INTO users (username, password) VALUES (?, ?)",
                   (body.username, hash_pw(body.password)))
        db.commit()
        return {"message": "User created"}
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="Username already taken")

@app.post("/login")
def login(body: AuthPayload):
    db = get_db()
    user = db.execute("SELECT * FROM users WHERE username=? AND password=?",
                      (body.username, hash_pw(body.password))).fetchone()
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"token": make_token(body.username), "username": body.username}

@app.get("/me")
def me(username: str = Depends(verify_token)):
    return {"username": username}
