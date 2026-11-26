from groq import Groq
import os
import json
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_quiz_questions(resume_text, role):
    prompt = f"""
You are a campus placement assistant for Indian college students.

Read this resume and extract the top 3 technical skills the candidate has.
Then generate exactly 2 beginner-friendly questions per skill (6 questions total).
and don't give same question for multiple skills. Make sure questions are basic and suitable for a fresher or final year student.
also if the same student/person checks again and again with the resume, the questions should be different each time but still basic and relevant to the skills.

RESUME: 
{resume_text}

TARGET ROLE: {role}

Rules for questions:
- Questions must be BASIC level — suitable for a fresher or final year student
- Think "what is", "what does", "difference between", "what keyword"
- NOT advanced algorithms, NOT system design, NOT complex architecture
- Questions a 3rd year and 4th year CS/IT student should know

Return ONLY valid JSON, no markdown, no extra text:
{{
  "skills": ["skill1", "skill2", "skill3"],
  "questions": [
    {{
      "skill": "skill1",
      "question": "basic question here?",
      "answer": "simple clear answer in 2-3 sentences"
    }},
    {{
      "skill": "skill1", 
      "question": "another basic question?",
      "answer": "simple clear answer in 2-3 sentences"
    }},
    {{
      "skill": "skill2",
      "question": "basic question here?",
      "answer": "simple clear answer in 2-3 sentences"
    }},
    {{
      "skill": "skill2",
      "question": "another basic question?",
      "answer": "simple clear answer in 2-3 sentences"
    }},
    {{
      "skill": "skill3",
      "question": "basic question here?",
      "answer": "simple clear answer in 2-3 sentences"
    }},
    {{
      "skill": "skill3",
      "question": "another basic question?",
      "answer": "simple clear answer in 2-3 sentences"
    }}
  ]
}}
"""
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.5,
        max_tokens=1500
    )
    text = response.choices[0].message.content.strip()
    text = text.replace("```json", "").replace("```", "").strip()
    return json.loads(text)


def evaluate_quiz(answers, analysis):
    total = len(answers)
    correct = 0
    feedback = []

    eval_prompt = f"""
You are evaluating a student's quiz answers.
For each question, decide if the student's answer is correct, partially correct, or wrong.
Be lenient — if they show basic understanding, count it as correct. 
if the answer is mostly right but has minor mistakes, count it as partial but give feedback on what they missed also give enough score like how the correct answer scores. 
if the answer is wrong but they mentioned some relevant points, count it as partial and give feedback on what they got right and what they missed. if the answer is completely wrong or irrelevant, count it as wrong.

Evaluate these answers:
{json.dumps(answers, indent=2)}

Return ONLY valid JSON:
{{
  "results": [
    {{
      "question": "question text",
      "skill": "skill name",
      "verdict": "correct" or "partial" or "wrong",
      "feedback": "one line feedback",
      "correctAnswer": "the correct answer in 2-3 simple sentences"
    }}
  ],
  "correct_count": <number of fully correct + partial answers>,
  "total": {total}
}}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": eval_prompt}],
        temperature=0.3,
        max_tokens=1000
    )
    text = response.choices[0].message.content.strip()
    text = text.replace("```json", "").replace("```", "").strip()
    eval_result = json.loads(text)

    correct = eval_result.get("correct_count", 0)

    # Adjust ATS score based on quiz performance
    ratio = correct / total if total > 0 else 0
    original_ats = analysis.get("ats_score", 70)
    original_conf = analysis.get("confidence_score", 70)

    if ratio >= 0.83:      # 5-6 correct
        adjustment = 0
    elif ratio >= 0.66:    # 4 correct
        adjustment = -5
    elif ratio >= 0.5:     # 3 correct
        adjustment = -10
    elif ratio >= 0.33:    # 2 correct
        adjustment = -18
    else:                  # 0-1 correct
        adjustment = -25

    analysis["ats_score"] = max(20, original_ats + adjustment)
    analysis["confidence_score"] = max(20, original_conf + adjustment)

    return {
        "updated_analysis": analysis,
        "quiz_score": {
            "correct": correct,
            "total": total,
            "percentage": round((correct / total) * 100) if total > 0 else 0
        },
        "feedback": eval_result.get("results", [])
    }