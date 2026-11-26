from groq import Groq
import os
import json
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))
  
API_KEY = os.getenv("GROQ_API_KEY")
print(f"✅ Analyzer using key: {API_KEY[:10]}...")

client = Groq(api_key=API_KEY)

def analyze_resume(resume_text, job_description, role, company):
    prompt = f"""
You are an expert career coach for the Indian job market.
Analyze this resume and return ONLY valid JSON, no markdown, no extra text.

RESUME: {resume_text}
JOB DESCRIPTION: {job_description}
TARGET ROLE: {role}
TARGET COMPANY: {company}

Return this exact JSON:
{{
  "confidence_score": 75,
  "ats_score": 70,
  "matched_skills": ["skill1", "skill2"],     
  "missing_skills": ["skill3", "skill4"],
  "mistakes": ["mistake1", "mistake2"],
  "interview_questions": ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"],
  "skill_path": ["step1", "step2", "step3", "step4", "step5"],
  "pipeline_simulation": {{
    "screening": "pass",
    "screening_reason": "reason",
    "hr_round": "pass",
    "hr_reason": "reason",
    "technical_round": "fail",
    "technical_reason": "reason"
  }},
  "resume_rewrite": "improved summary",
  "recruiter_verdict": "verdict in 2 sentences",
  "company_questions": ["q1", "q2", "q3", "q4", "q5"],
  "impact_simulator": "impact description"
}}
"""
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=2000
        )
        text = response.choices[0].message.content.strip()
        text = text.replace("```json", "").replace("```", "").strip()
        return json.loads(text)
    except Exception as e:
        print(f"❌ Groq Error: {e}")
        raise Exception(f"AI Analysis failed: {str(e)}")