from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from agent.controller import run_agent
from db.user import create_user_table

import sqlite3

app = FastAPI()

# ✅ CREATE USER TABLE ON START
create_user_table()

# ✅ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# 🟢 HOME
@app.get("/")
def home():
    return {"message": "Job Agent Running 🚀"}


# 🔥 SIGNUP API
@app.post("/signup")
def signup(user: dict = Body(...)):
    try:
        conn = sqlite3.connect("jobs.db")
        cursor = conn.cursor()

        cursor.execute(
            """
            INSERT INTO users (name, email, password, skills, experience, education)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                user.get("name"),
                user.get("email"),
                user.get("password"),
                user.get("skills"),
                user.get("experience"),
                user.get("education")
            )
        )

        conn.commit()
        conn.close()

        return {"message": "User created successfully ✅"}

    except Exception as e:
        print("SIGNUP ERROR:", str(e))
        return {"error": str(e)}


# 🔥 LOGIN API
@app.post("/login")
def login(user: dict = Body(...)):
    try:
        conn = sqlite3.connect("jobs.db")
        cursor = conn.cursor()

        cursor.execute(
            "SELECT * FROM users WHERE email=? AND password=?",
            (user.get("email"), user.get("password"))
        )

        result = cursor.fetchone()
        conn.close()

        if result:
            return {
                "message": "Login successful ✅",
                "user": {
                    "id": result[0],
                    "name": result[1],
                    "email": result[2],
                    "skills": result[4],
                    "experience": result[5],
                    "education": result[6]
                }
            }
        else:
            return {"error": "Invalid email or password ❌"}

    except Exception as e:
        print("LOGIN ERROR:", str(e))
        return {"error": str(e)}


# 🚀 RUN AGENT (FIXED)
@app.post("/run-agent")
async def start(role: str, location: str, email: str):
    data = await run_agent(role, location, email)  # ✅ PASS EMAIL ONLY
    return {"results": data}