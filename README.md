# Hackheist 
# Saksham 🎓
*Smart Student Competency Analysis & Placement Readiness.*

Saksham is a student competency analytics web app that tracks academics, skills, projects, and achievements to measure placement readiness and deliver personalized career guidance.

## ✨ Features
- 📊 Dashboard with live placement readiness score & growth chart
- 🎓 Profile & semester-wise academic tracking (SGPA/CGPA)
- 🛠️ Technical & soft skills tracker with proficiency levels
- 📁 Project portfolio & verified achievements log
- ⚖️ Competency analysis with customizable scoring weights
- ✨ Local RAG-based AI Career Assistant & 30-day growth roadmap
- 📄 Exportable competency reports (CSV, JSON, Print/PDF)
- 🌙 Dark mode, milestones, tasks & local backup/reset

## 🔄 How It Works
1. Set up your student profile and target career role.
2. Add your semesters, skills, projects, and achievements.
3. Saksham calculates your weighted competency and placement readiness score.
4. Track strengths, skill gaps, and progress on the dashboard.
5. Ask the AI Career Assistant for tailored placement, skill, or resume guidance.
6. Export your competency summary as CSV, JSON, or PDF.

## 🛠️ Technology Stack
- **Frontend:** React (`19.2.8`), Vite (`8.3.0`), React Router (`7.18.4`), CSS3, Lucide React (`1.47.0`)
- **State & Storage:** React Context API, Browser `localStorage` (with CSV/JSON export)
- **AI / RAG:** Local retrieval-based career assistant preview (`rag/` reserved for full RAG pipeline)
- **Backend / Database:** Architecture placeholders ready (`database/backend/`, `rag/`, `docs/`)
- **Deployment:** Vercel

## 📁 Project Structure
```text
TECHNOCAVE-2026/
├── vercel.json
├── README.md
├── database/
│   └── backend/
├── docs/
├── rag/
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── vercel.json
    ├── public/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── context/
        │   └── StudentContext.jsx
        ├── components/
        │   ├── Layout.jsx
        │   ├── Sidebar.jsx
        │   ├── Topbar.jsx
        │   ├── CompetencyCard.jsx
        │   ├── GrowthChart.jsx
        │   ├── PlacementReadiness.jsx
        │   ├── QuickLinks.jsx
        │   ├── StatCard.jsx
        │   ├── StudentMilestones.jsx
        │   └── UpcomingTasks.jsx
        └── pages/
            ├── Dashboard.jsx
            ├── Profile.jsx
            ├── Academics.jsx
            ├── Skills.jsx
            ├── Projects.jsx
            ├── Achievements.jsx
            ├── CompetencyAnalysis.jsx
            ├── AIInsights.jsx
            ├── Reports.jsx
            └── Settings.jsx


