from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_resume(data):
    prompt = f"""
You are an expert ATS resume writer specializing in the Indian job market.

Create a professional ATS-friendly resume for this person targeting the role and company below.
Optimize it with keywords from the job description to maximize ATS score.

CANDIDATE DETAILS:
Name: {data['fullName']}
Email: {data['email']}
Phone: {data['phone']}
LinkedIn: {data['linkedin']}
Target Role: {data['role']}
Target Company: {data['company']}

JOB DESCRIPTION:
{data['jobDescription']}

EDUCATION:
{data['education']}

WORK EXPERIENCE / INTERNSHIPS:
{data['experience']}

PROJECTS:
{data['projects']}

SKILLS:
{data['skills']}

CERTIFICATIONS:
{data['certifications']}

Create a complete, professional ATS-friendly resume with:
1. Strong professional summary targeting the role
2. Rewritten experience bullets with action verbs and metrics
3. Rewritten project descriptions with technical keywords from JD
4. Optimized skills section matching JD keywords
5. Clean formatting that ATS systems can parse

Return the resume as plain text, properly formatted with sections.
Make it specific to {data['company'] if data['company'] else 'the target company'}.
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=3000
        )
        resume_text = response.choices[0].message.content.strip()
        return {"resume": resume_text}

    except Exception as e:
        print(f"❌ Groq Error: {e}")
        raise Exception(f"Resume generation failed: {str(e)}")