import httpx

async def call_llm(prompt):
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:  # 🔥 increased timeout
            response = await client.post(
                "http://localhost:11434/api/generate",
                json={
                    "model": "mistral",
                    "prompt": prompt,
                    "stream": False
                }
            )

        return response.json().get("response", "No response")

    except Exception as e:
        return f"LLM Error: {str(e)}"