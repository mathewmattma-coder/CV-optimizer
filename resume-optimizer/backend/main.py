from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from services.parallax_client import ParallaxClient
from services.resume_analyzer import ResumeAnalyzer
import uvicorn

app = FastAPI(
    title="简历优化助手 API",
    description="基于 Parallax 本地 AI 的智能简历优化系统",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

parallax_client = ParallaxClient()
analyzer = ResumeAnalyzer(parallax_client)

class ResumeData(BaseModel):
    name: str
    email: str
    phone: str
    experience: List[dict]
    education: List[dict]
    skills: List[str]
    summary: Optional[str] = ""

class JobDescription(BaseModel):
    title: str
    description: str
    requirements: List[str]

@app.get("/")
def root():
    return {
        "message": "简历优化助手 API",
        "version": "1.0.0"
    }

@app.post("/api/analyze")
async def analyze_resume(resume: ResumeData):
    """分析简历"""
    try:
        analysis = analyzer.analyze(resume.dict())
        return {
            "success": True,
            "analysis": analysis
        }
    except Exception as e:
        raise HTTPException(500, f"分析失败: {str(e)}")

@app.post("/api/optimize")
async def optimize_resume(resume: ResumeData):
    """优化简历"""
    try:
        optimized = analyzer.optimize(resume.dict())
        return {
            "success": True,
            "optimized": optimized
        }
    except Exception as e:
        raise HTTPException(500, f"优化失败: {str(e)}")

@app.post("/api/match")
async def match_job(resume: ResumeData, job: JobDescription):
    """岗位匹配分析"""
    try:
        match_result = analyzer.match(resume.dict(), job.dict())
        return {
            "success": True,
            "match": match_result
        }
    except Exception as e:
        raise HTTPException(500, f"匹配失败: {str(e)}")

@app.get("/api/parallax-status")
def check_parallax():
    """检查 Parallax 连接状态"""
    is_connected = parallax_client.is_connected()
    return {
        "connected": is_connected,
        "model": parallax_client.model,
        "endpoint": parallax_client.base_url
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

