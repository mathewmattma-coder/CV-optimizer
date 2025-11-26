# 智能简历优化助手

基于 React + Tailwind + Parallax 的智能简历优化助手，提供简历分析、优化和岗位匹配功能。

## ✨ 核心功能

- 📄 简历分析和评分
- ✨ AI 驱动的简历优化
- 🎯 岗位匹配分析
- 📥 PDF 导出
- 🔒 数据完全本地化

## 🚀 快速开始

### 环境要求

- Python 3.10+
- Node.js 18+
- Parallax 已安装并运行 DeepSeek R1 模型

### 安装步骤

1. 克隆仓库
```bash
git clone https://github.com/yourusername/resume-optimizer.git
cd resume-optimizer
```

2. 安装后端依赖
```bash
cd backend
pip install -r requirements.txt
```

3. 安装前端依赖
```bash
cd ../frontend
npm install
```

4. 启动后端
```bash
cd backend
python main.py
```

5. 启动前端（新终端）
```bash
cd frontend
npm run dev
```

访问 http://localhost:3000

## 📖 使用指南

1. **填写简历信息**
   - 基本信息（姓名、邮箱、电话）
   - 个人简介
   - 工作经历
   - 教育背景
   - 技能列表

2. **分析简历**
   - 点击"分析简历"查看优缺点
   - 获得改进建议

3. **优化简历**
   - 点击"优化简历"获得AI优化版本
   - 可以导出为PDF

4. **岗位匹配**
   - 输入目标岗位信息
   - 点击"岗位匹配"查看匹配度
   - 了解匹配和缺失的技能

## 🛠 技术栈

- **AI 引擎**: Parallax + DeepSeek R1
- **后端**: Python FastAPI
- **前端**: React + Tailwind CSS
- **PDF**: jsPDF

## 📁 项目结构

```
resume-optimizer/
├── backend/
│   ├── main.py
│   └── services/
│       ├── parallax_client.py
│       └── resume_analyzer.py
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🎯 隐私保护

- ✅ 所有简历数据存储在本地
- ✅ AI 推理完全离线
- ✅ 不上传任何数据到云端

## 📝 License

MIT License

