from tools.scraper import scrape_jobs
from tools.resume import generate_resume
from tools.cover_letter import generate_cover_letter
from tools.matcher import get_match_score
from db.database import save_job

import sqlite3
import json


# 🔥 GET USER FROM DB
def get_user(email):
    try:
        conn = sqlite3.connect("jobs.db")
        cursor = conn.cursor()

        cursor.execute(
            "SELECT name, email, skills, experience, education FROM users WHERE email = ?",
            (email,)
        )
        row = cursor.fetchone()
        conn.close()

        if not row:
            return None

        return {
            "name": row[0],
            "email": row[1],
            "skills": row[2],
            "experience": row[3],
            "education": row[4]
        }

    except Exception as e:
        print("❌ DB ERROR:", e)
        return None


# 🔥 MAIN AGENT FUNCTION
async def run_agent(role, location, email):
    try:
        # STEP 1: Fetch jobs
        jobs = await scrape_jobs(role, location)

        # STEP 2: Get user
        user = get_user(email)

        if not user:
            return [{
                "error": "User not found. Please login again."
            }]

        results = []

        # STEP 3: Process each job
        for job in jobs:
            description = job.get("description") or "No job description available"

            try:
                # 🔥 Resume (JSON)
                resume = await generate_resume(description, user)

                print("✅ Resume Output:", resume)   # DEBUG

                # 🔥 Cover Letter
                cover_letter = await generate_cover_letter(
                    description,
                    role,
                    user
                )

                # 🔥 Match Score
                match_score = await get_match_score(description, role)

            except Exception as e:
                print("❌ AI ERROR:", e)

                resume = {
                    "name": user.get("name"),
                    "title": "Software Engineer",
                    "summary": "Resume generation failed",
                    "skills": [],
                    "experience": [],
                    "education": []
                }

                cover_letter = "Cover letter generation failed"
                match_score = "N/A"

            # 🔥 Save job safely (convert resume to string)
            try:
                save_job(
                    job.get("title", "N/A"),
                    job.get("company", "N/A"),
                    json.dumps(resume)   # ✅ FIX
                )
            except Exception as e:
                print("❌ DB SAVE ERROR:", e)

            # 🔥 Send to frontend
            results.append({
                "title": job.get("title", "N/A"),
                "company": job.get("company", "N/A"),
                "description": description,   # ✅ FIXED SPELLING
                "resume": resume,
                "cover_letter": cover_letter,
                "match_score": match_score,
                "apply_url": job.get("apply_url", "")
            })

        return results

    except Exception as e:
        print("❌ AGENT ERROR:", e)
        return [{
            "error": "Something went wrong in agent execution"
        }]