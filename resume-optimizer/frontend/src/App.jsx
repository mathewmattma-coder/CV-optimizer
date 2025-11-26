import React, { useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';

const API_BASE = 'http://localhost:8000/api';

function App() {
  const [resume, setResume] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    experience: [{ company: '', position: '', duration: '', description: '' }],
    education: [{ school: '', degree: '', year: '' }],
    skills: []
  });
  
  const [job, setJob] = useState({
    title: '',
    description: '',
    requirements: []
  });
  
  const [analysis, setAnalysis] = useState(null);
  const [optimized, setOptimized] = useState(null);
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newRequirement, setNewRequirement] = useState('');

  const addExperience = () => {
    setResume({
      ...resume,
      experience: [...resume.experience, { company: '', position: '', duration: '', description: '' }]
    });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...resume.experience];
    updated[index][field] = value;
    setResume({ ...resume, experience: updated });
  };

  const addEducation = () => {
    setResume({
      ...resume,
      education: [...resume.education, { school: '', degree: '', year: '' }]
    });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...resume.education];
    updated[index][field] = value;
    setResume({ ...resume, education: updated });
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setResume({ ...resume, skills: [...resume.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    setResume({
      ...resume,
      skills: resume.skills.filter((_, i) => i !== index)
    });
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setJob({ ...job, requirements: [...job.requirements, newRequirement.trim()] });
      setNewRequirement('');
    }
  };

  const analyzeResume = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/analyze`, resume);
      setAnalysis(response.data.analysis);
    } catch (error) {
      alert('分析失败: ' + (error.response?.data?.detail || error.message));
    } finally {
      setLoading(false);
    }
  };

  const optimizeResume = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/optimize`, resume);
      setOptimized(response.data.optimized);
    } catch (error) {
      alert('优化失败: ' + (error.response?.data?.detail || error.message));
    } finally {
      setLoading(false);
    }
  };

  const matchJob = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/match`, { resume, job });
      setMatchResult(response.data.match);
    } catch (error) {
      alert('匹配失败: ' + (error.response?.data?.detail || error.message));
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    const data = optimized || resume;
    
    let y = 20;
    doc.setFontSize(20);
    doc.text(data.name, 20, y);
    y += 10;
    
    doc.setFontSize(12);
    doc.text(`邮箱: ${data.email} | 电话: ${data.phone}`, 20, y);
    y += 15;
    
    if (data.summary) {
      doc.setFontSize(16);
      doc.text('个人简介', 20, y);
      y += 8;
      doc.setFontSize(12);
      const summaryLines = doc.splitTextToSize(data.summary, 170);
      doc.text(summaryLines, 20, y);
      y += summaryLines.length * 7 + 10;
    }
    
    if (data.experience && data.experience.length > 0) {
      doc.setFontSize(16);
      doc.text('工作经验', 20, y);
      y += 8;
      doc.setFontSize(12);
      data.experience.forEach(exp => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(`${exp.position} - ${exp.company} (${exp.duration})`, 20, y);
        y += 7;
        const descLines = doc.splitTextToSize(exp.description || '', 170);
        doc.text(descLines, 20, y);
        y += descLines.length * 7 + 5;
      });
    }
    
    doc.save('resume.pdf');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center text-white mb-8">
          <h1 className="text-4xl font-bold mb-2">📄 智能简历优化助手</h1>
          <p className="text-lg opacity-90">基于 Parallax 本地 AI，保护隐私</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 左侧：简历输入 */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-purple-600 mb-4">简历信息</h2>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="姓名"
                value={resume.name}
                onChange={(e) => setResume({ ...resume, name: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <input
                type="email"
                placeholder="邮箱"
                value={resume.email}
                onChange={(e) => setResume({ ...resume, email: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <input
                type="tel"
                placeholder="电话"
                value={resume.phone}
                onChange={(e) => setResume({ ...resume, phone: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <textarea
                placeholder="个人简介"
                value={resume.summary}
                onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                className="w-full p-2 border rounded"
                rows="3"
              />
              
              <div>
                <h3 className="font-semibold mb-2">工作经验</h3>
                {resume.experience.map((exp, i) => (
                  <div key={i} className="mb-4 p-3 border rounded">
                    <input
                      type="text"
                      placeholder="公司"
                      value={exp.company}
                      onChange={(e) => updateExperience(i, 'company', e.target.value)}
                      className="w-full p-2 border rounded mb-2"
                    />
                    <input
                      type="text"
                      placeholder="职位"
                      value={exp.position}
                      onChange={(e) => updateExperience(i, 'position', e.target.value)}
                      className="w-full p-2 border rounded mb-2"
                    />
                    <input
                      type="text"
                      placeholder="时间"
                      value={exp.duration}
                      onChange={(e) => updateExperience(i, 'duration', e.target.value)}
                      className="w-full p-2 border rounded mb-2"
                    />
                    <textarea
                      placeholder="工作描述"
                      value={exp.description}
                      onChange={(e) => updateExperience(i, 'description', e.target.value)}
                      className="w-full p-2 border rounded"
                      rows="2"
                    />
                  </div>
                ))}
                <button onClick={addExperience} className="text-purple-600 text-sm">+ 添加经历</button>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">教育背景</h3>
                {resume.education.map((edu, i) => (
                  <div key={i} className="mb-2 flex gap-2">
                    <input
                      type="text"
                      placeholder="学校"
                      value={edu.school}
                      onChange={(e) => updateEducation(i, 'school', e.target.value)}
                      className="flex-1 p-2 border rounded"
                    />
                    <input
                      type="text"
                      placeholder="学位"
                      value={edu.degree}
                      onChange={(e) => updateEducation(i, 'degree', e.target.value)}
                      className="flex-1 p-2 border rounded"
                    />
                    <input
                      type="text"
                      placeholder="年份"
                      value={edu.year}
                      onChange={(e) => updateEducation(i, 'year', e.target.value)}
                      className="w-24 p-2 border rounded"
                    />
                  </div>
                ))}
                <button onClick={addEducation} className="text-purple-600 text-sm">+ 添加教育</button>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">技能</h3>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="技能"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    className="flex-1 p-2 border rounded"
                  />
                  <button onClick={addSkill} className="px-4 py-2 bg-purple-600 text-white rounded">添加</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resume.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-2">
                      {skill}
                      <button onClick={() => removeSkill(i)} className="text-purple-700">×</button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex gap-2">
              <button
                onClick={analyzeResume}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
              >
                {loading ? '分析中...' : '分析简历'}
              </button>
              <button
                onClick={optimizeResume}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700 disabled:opacity-50"
              >
                {loading ? '优化中...' : '优化简历'}
              </button>
            </div>
          </div>

          {/* 右侧：岗位匹配和结果 */}
          <div className="space-y-6">
            {/* 岗位信息 */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-600 mb-4">岗位信息</h2>
              <input
                type="text"
                placeholder="职位名称"
                value={job.title}
                onChange={(e) => setJob({ ...job, title: e.target.value })}
                className="w-full p-2 border rounded mb-2"
              />
              <textarea
                placeholder="岗位描述"
                value={job.description}
                onChange={(e) => setJob({ ...job, description: e.target.value })}
                className="w-full p-2 border rounded mb-2"
                rows="3"
              />
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="要求"
                  value={newRequirement}
                  onChange={(e) => setNewRequirement(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addRequirement()}
                  className="flex-1 p-2 border rounded"
                />
                <button onClick={addRequirement} className="px-4 py-2 bg-purple-600 text-white rounded">添加</button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {job.requirements.map((req, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-100 rounded text-sm">
                    {req}
                  </span>
                ))}
              </div>
              <button
                onClick={matchJob}
                disabled={loading}
                className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? '匹配中...' : '岗位匹配'}
              </button>
            </div>

            {/* 分析结果 */}
            {analysis && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-purple-600 mb-4">分析结果</h2>
                {analysis.score && (
                  <div className="mb-4">
                    <p className="text-3xl font-bold text-purple-600">{analysis.score}/100</p>
                  </div>
                )}
                {analysis.strengths && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-green-600">优点</h3>
                    <ul className="list-disc list-inside">
                      {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                )}
                {analysis.weaknesses && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-red-600">不足</h3>
                    <ul className="list-disc list-inside">
                      {analysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                )}
                {analysis.suggestions && (
                  <div>
                    <h3 className="font-semibold text-blue-600">建议</h3>
                    <ul className="list-disc list-inside">
                      {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* 匹配结果 */}
            {matchResult && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-purple-600 mb-4">匹配结果</h2>
                {matchResult.match_score && (
                  <div className="mb-4">
                    <p className="text-3xl font-bold text-green-600">{matchResult.match_score}%</p>
                  </div>
                )}
                {matchResult.matched_skills && (
                  <div className="mb-4">
                    <h3 className="font-semibold">匹配技能</h3>
                    <div className="flex flex-wrap gap-2">
                      {matchResult.matched_skills.map((s, i) => (
                        <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {matchResult.missing_skills && (
                  <div className="mb-4">
                    <h3 className="font-semibold">缺失技能</h3>
                    <div className="flex flex-wrap gap-2">
                      {matchResult.missing_skills.map((s, i) => (
                        <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {matchResult.recommendations && (
                  <div>
                    <h3 className="font-semibold">建议</h3>
                    <ul className="list-disc list-inside">
                      {matchResult.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* 优化结果 */}
            {optimized && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-purple-600 mb-4">优化后的简历</h2>
                <div className="space-y-4">
                  <div>
                    <strong>个人简介：</strong>
                    <p>{optimized.summary}</p>
                  </div>
                  {optimized.experience && (
                    <div>
                      <strong>工作经验：</strong>
                      {optimized.experience.map((exp, i) => (
                        <div key={i} className="mt-2 p-2 bg-gray-50 rounded">
                          <p><strong>{exp.position}</strong> - {exp.company} ({exp.duration})</p>
                          <p className="text-sm">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={exportPDF}
                  className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  📥 导出 PDF
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

