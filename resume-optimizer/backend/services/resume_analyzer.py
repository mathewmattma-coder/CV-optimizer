from typing import Dict, Any
from services.parallax_client import ParallaxClient
import json

class ResumeAnalyzer:
    """简历分析器"""
    
    def __init__(self, llm_client: ParallaxClient):
        self.llm_client = llm_client
    
    def analyze(self, resume: Dict[str, Any]) -> Dict[str, Any]:
        """分析简历"""
        prompt = f"""作为HR专家，请分析以下简历并给出专业建议。

简历信息：
姓名：{resume.get('name', '')}
邮箱：{resume.get('email', '')}
电话：{resume.get('phone', '')}
个人简介：{resume.get('summary', '')}
工作经验：{json.dumps(resume.get('experience', []), ensure_ascii=False)}
教育背景：{json.dumps(resume.get('education', []), ensure_ascii=False)}
技能：{', '.join(resume.get('skills', []))}

请以JSON格式回复：
{{
  "strengths": ["优点1", "优点2"],
  "weaknesses": ["不足1", "不足2"],
  "suggestions": ["建议1", "建议2"],
  "score": 评分(0-100)
}}

只返回JSON，不要其他文字。"""
        
        ai_response = self.llm_client.generate(prompt)
        
        try:
            json_match = ai_response.match(/\{[\s\S]*\}/)
            if json_match:
                analysis = json.loads(json_match[0])
            else:
                analysis = {}
        except:
            analysis = {}
        
        return analysis
    
    def optimize(self, resume: Dict[str, Any]) -> Dict[str, Any]:
        """优化简历"""
        prompt = f"""作为简历优化专家，请优化以下简历内容，使其更加专业、有吸引力。

原始简历：
{json.dumps(resume, ensure_ascii=False, indent=2)}

请优化以下方面：
1. 个人简介更加突出优势
2. 工作经验描述更加具体、量化
3. 技能描述更加专业
4. 整体结构更加清晰

请以JSON格式返回优化后的简历，保持原有结构：
{{
  "name": "姓名",
  "email": "邮箱",
  "phone": "电话",
  "summary": "优化后的个人简介",
  "experience": [优化后的工作经验],
  "education": [教育背景],
  "skills": [优化后的技能列表]
}}

只返回JSON，不要其他文字。"""
        
        ai_response = self.llm_client.generate(prompt, max_tokens=3000)
        
        try:
            json_match = ai_response.match(/\{[\s\S]*\}/)
            if json_match:
                optimized = json.loads(json_match[0])
            else:
                optimized = resume
        except:
            optimized = resume
        
        return optimized
    
    def match(self, resume: Dict[str, Any], job: Dict[str, Any]) -> Dict[str, Any]:
        """岗位匹配分析"""
        prompt = f"""作为招聘专家，请分析简历与岗位的匹配度。

简历信息：
{json.dumps(resume, ensure_ascii=False, indent=2)}

岗位信息：
职位：{job.get('title', '')}
描述：{job.get('description', '')}
要求：{', '.join(job.get('requirements', []))}

请以JSON格式回复：
{{
  "match_score": 匹配度(0-100),
  "matched_skills": ["匹配的技能1", "匹配的技能2"],
  "missing_skills": ["缺失的技能1", "缺失的技能2"],
  "recommendations": ["建议1", "建议2"],
  "overall_assessment": "总体评估"
}}

只返回JSON，不要其他文字。"""
        
        ai_response = self.llm_client.generate(prompt)
        
        try:
            json_match = ai_response.match(/\{[\s\S]*\}/)
            if json_match:
                match_result = json.loads(json_match[0])
            else:
                match_result = {}
        except:
            match_result = {}
        
        return match_result

