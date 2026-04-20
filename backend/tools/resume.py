from tools.llm import call_llm
import json

async def generate_resume(job_desc, user):
    prompt = f"""
You are a professional resume generator.

STRICT RULES:
- Output ONLY valid JSON
- No explanations
- No extra text
- No code
- No markdown

FORMAT EXACTLY:

{{
  "name": "{user.get('name')}",
  "title": "Software Engineer",
  "summary": "4-5 line professional summary",
  "skills": ["Python", "SQL"],
  "experience": ["Built APIs", "Worked on ML models"],
  "education": ["B.Tech - NITW"]
}}

User:
Name: {user.get('name')}
Skills: {user.get('skills')}
Experience: {user.get('experience')}
Education: {user.get('education')}

Job:
{job_desc}
"""

    response = await call_llm(prompt)

    try:
        return json.loads(response)
    except Exception as e:
        print("❌ JSON failed:", e)

        # 🔥 fallback (important)
        return {
            "name": user.get("name"),
            "title": "Software Engineer",
            "summary": "Profile summary unavailable",
            "skills": user.get("skills", "").split(","),
            "experience": [user.get("experience")],
            "education": [user.get("education")]
        }