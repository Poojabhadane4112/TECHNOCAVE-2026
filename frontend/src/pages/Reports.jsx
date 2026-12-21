import {
  FileText,
  Printer,
  Download,
  FileJson,
  CheckCircle2,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

function Reports() {
  const { state, metrics } = useStudent();
  const generatedDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const downloadFile = (filename, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const rows = [
      ["Section", "Item", "Metric", "Details"],
      ["Profile", state.user.name, `CGPA ${metrics.avgCgpa}`, `${state.profile.degree} - ${state.profile.branch}`],
      ["Summary", "Overall Score", `${metrics.overallScore}/100`, metrics.readinessLabel],
      ...state.skills.map((s) => ["Skill", s.name, `${s.level}%`, s.category]),
      ...state.projects.map((p) => ["Project", p.title, p.status, p.techStack.join(" | ")]),
      ...state.achievements.map((a) => ["Achievement", a.title, a.category, a.issuer]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    downloadFile("hackheist-student-report.csv", csv, "text/csv;charset=utf-8");
  };

  const handleExportJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      summaryMetrics: metrics,
      studentData: state,
    };
    downloadFile(
      "hackheist-student-report.json",
      JSON.stringify(payload, null, 2),
      "application/json"
    );
  };

  return (
    <Layout>
      <div className="page-hero no-print">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <FileText size={26} />
          </div>
          <div>
            <p className="page-eyebrow">PROGRESS REPORTS</p>
            <h1>Student Competency Report</h1>
            <p>
              Print or export a complete snapshot of your profile, skills, projects,
              achievements, and placement readiness.
            </p>
          </div>
        </div>

        <div className="hero-actions">
          <button type="button" className="btn-secondary" onClick={handleExportCsv}>
            <Download size={16} />
            CSV
          </button>
          <button type="button" className="btn-secondary" onClick={handleExportJson}>
            <FileJson size={16} />
            JSON
          </button>
          <button type="button" className="btn-primary" onClick={() => window.print()}>
            <Printer size={16} />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Report Header Banner */}
      <div className="report-banner">
        <div>
          <h2>{state.user.name} — Competency Summary</h2>
          <p>
            {state.profile.degree} in {state.profile.branch} · {state.profile.college}
          </p>
          <p>Target Role: {state.user.targetRole} · Generated {generatedDate}</p>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 38, fontWeight: 800, color: "var(--olive-dark)" }}>
            {metrics.overallScore}/100
          </div>
          <span className="badge">{metrics.readinessLabel}</span>
        </div>
      </div>

      {/* Key Metrics */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-title">Average CGPA</div>
          <div className="stat-value">{metrics.avgCgpa}</div>
          <div className="stat-subtitle">{state.semesters.length} semesters logged</div>
        </div>
        <div className="stat-card">
          <div className="stat-title">Technical Score</div>
          <div className="stat-value">{metrics.technicalAvg}%</div>
          <div className="stat-subtitle">Soft skills: {metrics.softAvg}%</div>
        </div>
        <div className="stat-card">
          <div className="stat-title">Completed Projects</div>
          <div className="stat-value">{metrics.completedProjects}</div>
          <div className="stat-subtitle">{state.projects.length} total in portfolio</div>
        </div>
        <div className="stat-card">
          <div className="stat-title">Achievements</div>
          <div className="stat-value">{state.achievements.length}</div>
          <div className="stat-subtitle">Profile {metrics.profileCompletion}% complete</div>
        </div>
      </section>

      {/* Competency Table */}
      <section className="dashboard-card" style={{ marginBottom: 20 }}>
        <div className="card-heading">
          <div>
            <h2>Competency Scorecard</h2>
            <p>Weighted dimensions used for placement readiness assessment</p>
          </div>
        </div>

        <table className="report-summary-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Weight</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Academic Performance</td>
              <td>{state.settings.scoringWeights.academics}%</td>
              <td><strong>{metrics.academicScore}%</strong></td>
              <td><span className="badge">{metrics.avgCgpa} CGPA</span></td>
            </tr>
            <tr>
              <td>Technical Skills</td>
              <td>{state.settings.scoringWeights.technical}%</td>
              <td><strong>{metrics.technicalAvg}%</strong></td>
              <td><span className="badge">{state.skills.filter((s) => s.category === "Technical").length} skills</span></td>
            </tr>
            <tr>
              <td>Projects &amp; Builds</td>
              <td>{state.settings.scoringWeights.projects}%</td>
              <td><strong>{metrics.projectScore}%</strong></td>
              <td><span className="badge">{metrics.completedProjects} completed</span></td>
            </tr>
            <tr>
              <td>Soft Skills &amp; Communication</td>
              <td>{state.settings.scoringWeights.softSkills}%</td>
              <td><strong>{metrics.softAvg}%</strong></td>
              <td><span className="badge badge-amber">{metrics.softAvg >= 75 ? "Strong" : "Developing"}</span></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Projects & Achievements Summary */}
      <div className="two-col-grid">
        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Featured Projects</h2>
              <p>Latest portfolio items included in this report</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {state.projects.map((p) => (
              <div className="compact-row" key={p.id}>
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.techStack.join(", ")}</span>
                </div>
                <span className={`badge ${p.status !== "Completed" ? "badge-amber" : ""}`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>Verified Achievements</h2>
              <p>Awards, hackathons, and certifications</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {state.achievements.map((a) => (
              <div className="compact-row" key={a.id}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <CheckCircle2 size={17} style={{ color: "var(--olive)", flexShrink: 0 }} />
                  <div>
                    <strong>{a.title}</strong>
                    <span>{a.issuer} · {a.date}</span>
                  </div>
                </div>
                <span className="badge">{a.category}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default Reports;
