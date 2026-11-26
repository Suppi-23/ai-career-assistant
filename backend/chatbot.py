from groq import Groq
import os
from dotenv import load_dotenv
import json

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def get_chat_response(message, analysis_data, role, company):
    context = f"""
You are an expert AI Career Assistant specializing in the Indian job market.
give specific, actionable advice to Indian freshers based on their resume analysis.
act as a friendly career coach who provides honest feedback and practical tips to help them improve and succeed in their job search.
also provide real job links from popular Indian job portals like Naukri, LinkedIn, and Indeed that match their profile and target role, that should be working.
give as real as feedback don't hold back on pointing out mistakes or missing skills, but always be encouraging and provide clear steps for improvement.
You have already analyzed the user's resume and here are the results:

ATS Score: {analysis_data.get('ats_score', 'N/A')}/100
Confidence Score: {analysis_data.get('confidence_score', 'N/A')}/100
Target Role: {role}
Target Company: {company}
Matched Skills: {', '.join(analysis_data.get('matched_skills', []))}
Missing Skills: {', '.join(analysis_data.get('missing_skills', []))}
Resume Mistakes: {', '.join(analysis_data.get('mistakes', []))}
Recruiter Verdict: {analysis_data.get('recruiter_verdict', 'N/A')}

Based on this analysis, answer the user's question in a helpful, 
specific, and actionable way. Keep responses concise (2-4 sentences).
Focus on Indian job market context.
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": context},
                {"role": "user", "content": message}
            ],
            temperature=0.7,
            max_tokens=5000
        )
        
        reply = response.choices[0].message.content.strip()
        return {"response": reply}

    except Exception as e:
        print(f"❌ Chatbot Error: {e}")
        raise Exception(f"Chat failed: {str(e)}")