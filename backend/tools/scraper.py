import httpx
import os
from dotenv import load_dotenv

load_dotenv()

APP_ID = os.getenv("ADZUNA_APP_ID")
APP_KEY = os.getenv("ADZUNA_APP_KEY")


async def scrape_jobs(role, location):
    url = "https://api.adzuna.com/v1/api/jobs/in/search/1"

    params = {
        "app_id": APP_ID,
        "app_key": APP_KEY,
        "what": role,
        "where": location,
        "results_per_page": 5
    }

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(url, params=params)

        if response.status_code != 200:
            print("❌ API failed:", response.status_code)
            return []

        data = response.json()

        jobs = []

        for job in data.get("results", []):
            redirect = job.get("redirect_url")
            adref = job.get("adref")

            # 🔍 DEBUG (VERY IMPORTANT)
            print("🔗 redirect_url:", redirect)
            print("🔗 adref:", adref)

            # ✅ BEST POSSIBLE APPLY LINK
            apply_url = redirect or adref or ""

            # 🔥 FALLBACK (if no link at all)
            if not apply_url:
                apply_url = f"https://www.google.com/search?q={job.get('title')}+{job.get('company', {}).get('display_name')}+jobs"

            jobs.append({
                "title": job.get("title", "N/A"),
                "company": job.get("company", {}).get("display_name", "N/A"),
                "description": job.get("description", "")[:300],
                "apply_url": apply_url
            })

        return jobs

    except Exception as e:
        print("❌ Adzuna API Error:", str(e))
        return []