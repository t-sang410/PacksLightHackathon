from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GoalRequest(BaseModel):
    goal: str
    context: Optional[str] = None

@app.get("/")
def read_root():
    return {"message": "Shipyard Creator Contest API"}

from google import genai
from google.genai import types
import os
import json

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
client = genai.Client(api_key=GEMINI_API_KEY)

@app.post("/generate-plan")
def generate_plan(request: GoalRequest):
    if not GEMINI_API_KEY:
         # Fallback for when API key is missing (dev mode)
        return {
            "goal": request.goal,
            "plan": "API Key missing. Simulating plan: 1. Save money. 2. Book flight. 3. Go!"
        }

    try:
        prompt = f"""
        You are an adventurous travel coach for Gen Z women.
        Goal: "{request.goal}"
        Context: "{request.context or 'None provided'}"
        
        Task: Break this goal into a concrete plan.
        Return ONLY a JSON object with this structure:
        {{
            "title": "Creative Title for the Trip",
            "timeline": [
                {{
                    "phase": "Phase 1: Preparation",
                    "duration": "Month 1-2",
                    "actions": ["Action 1", "Action 2"]
                }}
            ],
            "micro_actions": ["Micro Action 1 (<15 mins)", "Micro Action 2"]
        }}
        """

        response = client.models.generate_content(
            model="gemini-flash-latest",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )
        
        plan_data = json.loads(response.text)
        
        return {
            "goal": request.goal,
            "plan": plan_data
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
