from tools.llm import call_llm

async def get_match_score(job_desc, role):
    prompt = f"""
You are a job matching system.

Compare this job description with the role: "{role}"

Job:
{job_desc}

Return ONLY in this format:

Score: <number between 0-100>

Rules:
- Do NOT write code
- Do NOT explain anything
- Do NOT include reasons
- Only return the score

Example:
Score: 78
"""

    response = await call_llm(prompt)

    # 🔥 CLEAN OUTPUT (extract number safely)
    try:
        score = int(response.split("Score:")[1].strip().split()[0])
        return f"{score}%"
    except:
        return "N/A"