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
    allow_origins=["*"],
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