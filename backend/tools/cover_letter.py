from tools.llm import call_llm

async def generate_cover_letter(job_desc, role, user):
    prompt = f"""
You are a professional career assistant.

Write a strong, realistic cover letter.

Candidate:
Name: {user.get('name')}
Skills: {user.get('skills')}
Experience: {user.get('experience')}
Education: {user.get('education')}

Job Role: {role}
Job Description:
{job_desc}

STRICT RULES:
- Professional tone
- No AI mention
- 150–180 words
- Personalized using candidate details
- Mention relevant skills clearly
- Show enthusiasm for company
- Use natural human tone

FORMAT:

Dear Hiring Manager,

<Write 3–4 short paragraphs>

Sincerely,
{user.get('name')}

Return ONLY the cover letter.
"""

    return await call_llm(prompt)