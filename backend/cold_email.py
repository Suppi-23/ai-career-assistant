from groq import Groq
import os
import json
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_emails(data):
    hr_address = f"Hi {data['hrName']}," if data['hrName'] else "Hi,"
    company_context = f"a company in {data['companyDomain']}" if data['companyDomain'] else "your company"

    prompt = f"""
You are an expert career coach helping Indian freshers write cold emails to get jobs.

Generate cold outreach content for this candidate:

Name: {data['yourName']}
Role Applying For: {data['yourRole']}
Top Skills: {data['yourSkills']}
College: {data['yourCollege']}
Best Project: {data['yourProject']}
Target Company: {data['companyName']} ({company_context})
HR/Manager Name: {data['hrName'] if data['hrName'] else 'Not specified'}
Tone: {data['tone']}

Generate content that:
- Sounds human and genuine, NOT like a template
- Is specific to {data['companyName']} — mention something relevant about them
- Highlights the project strongly — it's the best thing about this candidate
- Is concise — recruiters don't read long emails
- Ends with a clear call to action
- Suitable for Indian job market

Return ONLY valid JSON, no markdown:
{{
  "subject": "compelling email subject line",
  "cold_email": "full cold email body starting with {hr_address}\\n\\n... keep it under 200 words",
  "followup_subject": "follow up subject line",
  "followup_email": "short follow up email body, 80-100 words max, references the first email",
  "linkedin_dm": "LinkedIn connection note under 300 characters — very short and punchy",
  "pro_tips": [
    "tip 1 about sending cold emails in India",
    "tip 2 about best time to send",
    "tip 3 about what to do after sending",
    "tip 4 about personalizing further"
  ]
}}
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.8,
            max_tokens=2000
        )
        text = response.choices[0].message.content.strip()
        text = text.replace("```json", "").replace("```", "").strip()
        return json.loads(text)

    except Exception as e:
        print(f"❌ Groq Error: {e}")
        raise Exception(f"Email generation failed: {str(e)}")