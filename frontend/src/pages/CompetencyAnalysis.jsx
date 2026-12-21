import { Link } from "react-router-dom";
import {
  BarChart3,
  Target,
  TrendingUp,
  AlertCircle,
  Sparkles,
  ArrowUpRight,
  Briefcase,
} from "lucide-react";

import Layout from "../components/Layout";
import CompetencyCard from "../components/CompetencyCard";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

function RadarChart({ dimensions }) {
  const size = 320;
  const center = size / 2;
  const radius = 112;
  const count = dimensions.length;

  const point = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * radius * ratio,
      y: center + Math.sin(angle) * radius * ratio,
    };
  };

  const ringPoints = (ratio) =>
    dimensions
      .map((_, i) => {
        const p = point(i, ratio);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(" ");

  const dataPoints = dimensions
    .map((d, i) => {
      const p = point(i, Math.max(0.08, d.score / 100));
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="radar-wrapper">
      <svg
        className="radar-svg"
        width="100%"
        viewBox={`0 0 ${size} ${size}`}
        style={{ maxWidth: 360 }}
        role="img"
        aria-label="Competency radar chart"
      >
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <polygon key={r} points={ringPoints(r)} className="radar-grid" />
        ))}

        {dimensions.map((_, i) => {
          const outer = point(i, 1);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              className="radar-grid"
            />
          );
        })}

        <polygon points={dataPoints} className="radar-area" />

        {dimensions.map((d, i) => {
          const p = point(i, Math.max(0.08, d.score / 100));
          const lbl = point(i, 1.24);
          return (
            <g key={d.label}>
              <circle cx={p.x} cy={p.y} r="4.5" fill="var(--olive)" />
              <text x={lbl.x} y={lbl.y} textAnchor="middle" dominantBaseline="middle">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CompetencyAnalysis() {
  const { state, metrics } = useStudent();

  const dimensions = [
    { label: "Academics", score: metrics.academicScore, desc: `CGPA ${metrics.avgCgpa}/10` },
    { label: "Technical", score: metrics.technicalAvg, desc: "Core languages & engineering stack" },
    { label: "Projects", score: metrics.projectScore, desc: `${metrics.completedProjects} completed builds` },
    { label: "Problem Solving", score: metrics.problemSolvingSkill, desc: "DSA and analytical depth" },
    { label: "Communication", score: metrics.communicationSkill, desc: "Clarity & articulation" },
    { label: "Leadership", score: metrics.leadershipSkill, desc: "Collaboration & ownership" },
  ];

  const roleBenchmarks = [
    {
      role: "Full-Stack Software Engineer",
      match: Math.min(98, Math.round(metrics.technicalAvg * 0.4 + metrics.projectScore * 0.35 + metrics.academicScore * 0.25)),
      note: "Strong alignment in React, Java, SQL, and project delivery.",
    },
    {
      role: "Backend / Java Developer",
      match: Math.min(98, Math.round(metrics.technicalAvg * 0.45 + metrics.problemSolvingSkill * 0.3 + metrics.academicScore * 0.25)),
      note: "Boost System Design & distributed systems fundamentals.",
    },
    {
      role: "AI / ML Engineer Intern",
      match: Math.min(98, Math.round(metrics.projectScore * 0.35 + metrics.academicScore * 0.3 + metrics.technicalAvg * 0.35)),
      note: "Expand Python ML projects and evaluation benchmarks.",
    },
  ];

  return (
    <Layout>
      <div className="page-hero">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <BarChart3 size={26} />
          </div>
          <div>
            <p className="page-eyebrow">DATA-DRIVEN SCORING</p>
            <h1>Competency Analysis</h1>
            <p>
              Real-time weighted profile evaluation calculated from your academics,
              skills, projects, and achievements.
            </p>
          </div>
        </div>

        <Link to="/insights" className="btn-primary">
          <Sparkles size={17} />
          Ask AI Advisor
        </Link>
      </div>

      {/* Top stats */}
      <div className="three-col-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Composite Score</span>
            <div className="stat-icon">
              <Target size={20} />
            </div>
          </div>
          <div className="stat-value">{metrics.overallScore}/100</div>
          <div className="stat-subtitle">Status: {metrics.readinessLabel}</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Achievement Index</span>
            <div className="stat-icon">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="stat-value">{metrics.achievementScore}%</div>
          <div className="stat-subtitle">{state.achievements.length} verified records</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Scoring Weights</span>
            <div className="stat-icon">
              <BarChart3 size={20} />
            </div>
          </div>
          <div className="stat-value" style={{ fontSize: 18 }}>
            Acad {state.settings.scoringWeights.academics}% · Tech {state.settings.scoringWeights.technical}%
          </div>
          <div className="stat-subtitle">
            Proj {state.settings.scoringWeights.projects}% · Soft {state.settings.scoringWeights.softSkills}%{" "}
            <Link to="/settings" style={{ color: "var(--olive)", fontWeight: 600 }}>
              Customize
            </Link>
          </div>
        </div>
      </div>

      {/* Radar + Breakdown */}
      <div className="two-col-grid">
        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Competency Radar</h2>
              <p>Multi-dimensional balance across key pillars</p>
            </div>
            <span className="badge">{metrics.readinessLabel}</span>
          </div>
          <RadarChart dimensions={dimensions} />
        </section>

        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Dimension Breakdown</h2>
              <p>Weighted contributions to your readiness score</p>
            </div>
          </div>

          <div className="competency-list">
            {dimensions.map((d) => (
              <CompetencyCard
                key={d.label}
                name={d.label}
                score={d.score}
                description={d.desc}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Strengths vs Improvement Areas */}
      <div className="two-col-grid">
        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Top Strengths</h2>
              <p>Highest-scoring competencies to highlight on your resume</p>
            </div>
            <TrendingUp size={20} style={{ color: "var(--olive)" }} />
          </div>

          <div className="insight-list-card">
            {metrics.strongestAreas.map((s) => (
              <div className="compact-row" key={s.id}>
                <div>
                  <strong>{s.name}</strong>
                  <span>{s.category} · {s.tag}</span>
                </div>
                <span className="badge">{s.level}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Priority Improvement Areas</h2>
              <p>Targeted focus areas with highest readiness upside</p>
            </div>
            <AlertCircle size={20} style={{ color: "var(--amber)" }} />
          </div>

          <div className="insight-list-card">
            {metrics.improvementAreas.map((s) => (
              <div className="compact-row" key={s.id}>
                <div>
                  <strong>{s.name}</strong>
                  <span>{s.category} · target 80%+</span>
                </div>
                <span className="badge badge-amber">{s.level}%</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Placement Role Match */}
      <section className="dashboard-card">
        <div className="card-heading">
          <div>
            <h2>Role Readiness Match</h2>
            <p>Estimated fit against common campus placement tracks</p>
          </div>
          <Link to="/reports" className="view-button">
            Export Report <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="three-col-grid" style={{ marginBottom: 0 }}>
          {roleBenchmarks.map((item) => (
            <div className="compact-row" key={item.role} style={{ flexDirection: "column", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--olive-dark)", fontWeight: 700 }}>
                  <Briefcase size={15} />
                  {item.match}% Match
                </span>
              </div>
              <strong style={{ marginTop: 6 }}>{item.role}</strong>
              <span>{item.note}</span>
              <div className="progress-background" style={{ marginTop: 8 }}>
                <div className="progress-fill" style={{ width: `${item.match}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default CompetencyAnalysis;
