from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv
import fitz
import os

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

from analyzer import analyze_resume
from resume_builder import generate_resume
from chatbot import get_chat_response

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://localhost:3003",
        "https://ai-career-assistant.vercel.app",
        "https://ai-career-assistant-self.vercel.app",
        "https://ai-career-assistant-cfndfkx17-dedicate2.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Health Check ────────────────────────────────────────────
@app.get("/")
def root():
    return {"message": "AI Career Assistant Backend is running! 🚀"}


# ─── Resume Analysis ─────────────────────────────────────────
@app.post("/analyze")
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    role: str = Form(...),
    company: str = Form("")
):
    try:
        pdf_bytes = await resume.read()
        pdf_doc = fitz.open(stream=pdf_bytes, filetype="pdf")

        resume_text = ""
        for page in pdf_doc:
            resume_text += page.get_text()

        print(f"✅ Resume extracted: {len(resume_text)} characters")
        print(f"✅ Role: {role}, Company: {company}")

        result = analyze_resume(
            resume_text=resume_text,
            job_description=job_description,
            role=role,
            company=company
        )

        return result

    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )


# ─── ATS Resume Builder ──────────────────────────────────────
class ResumeData(BaseModel):
    fullName: str
    email: str
    phone: str = ""
    linkedin: str = ""
    role: str
    customRole: str = ""
    company: str = ""
    customCompany: str = ""
    jobDescription: str
    education: str = ""
    experience: str = ""
    projects: str = ""
    skills: str = ""
    certifications: str = ""

@app.post("/build-resume")
async def build_resume(data: ResumeData):
    try:
        result = generate_resume(data.dict())
        return result
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )


# ─── AI Chatbot ──────────────────────────────────────────────
class ChatMessage(BaseModel):
    message: str
    analysis_data: dict
    role: str = ""
    company: str = ""

@app.post("/chat")
async def chat(data: ChatMessage):
    try:
        result = get_chat_response(
            message=data.message,
            analysis_data=data.analysis_data,
            role=data.role,
            company=data.company
        )
        return result
    except Exception as e:
        print(f"❌ Chat Error: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )
    
    # ─── Analyze + Generate Quiz ────────────────────────────────
@app.post("/analyze-and-quiz")
async def analyze_and_quiz(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    role: str = Form(...),
    company: str = Form("")
):
    try:
        pdf_bytes = await resume.read()
        pdf_doc = fitz.open(stream=pdf_bytes, filetype="pdf")

        resume_text = ""
        for page in pdf_doc:
            resume_text += page.get_text()

        print(f"✅ Resume extracted: {len(resume_text)} characters")

        # Run analysis and quiz generation in parallel concept
        from quiz import generate_quiz_questions
        
        analysis = analyze_resume(
            resume_text=resume_text,
            job_description=job_description,
            role=role,
            company=company
        )

        quiz_data = generate_quiz_questions(
            resume_text=resume_text,
            role=role
        )

        return {
            "analysis": analysis,
            "questions": quiz_data["questions"]
        }

    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return JSONResponse(status_code=500, content={"error": str(e)})


# ─── Evaluate Quiz ───────────────────────────────────────────
class QuizEvalData(BaseModel):
    answers: list
    analysis: dict

@app.post("/evaluate-quiz")
async def evaluate_quiz_endpoint(data: QuizEvalData):
    try:
        from quiz import evaluate_quiz
        result = evaluate_quiz(
            answers=data.answers,
            analysis=data.analysis
        )
        return result
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return JSONResponse(status_code=500, content={"error": str(e)})


# ─── Cold Email Generator ───────────────────────────────────
class ColdEmailData(BaseModel):
    yourName: str
    yourRole: str
    yourSkills: str = ""
    yourCollege: str = ""
    yourProject: str = ""
    hrName: str = ""
    companyName: str
    companyDomain: str = ""
    tone: str = "formal"

@app.post("/generate-cold-email")
async def generate_cold_email(data: ColdEmailData):
    try:
        from cold_email import generate_emails
        result = generate_emails(data.dict())
        return result
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return JSONResponse(status_code=500, content={"error": str(e)})