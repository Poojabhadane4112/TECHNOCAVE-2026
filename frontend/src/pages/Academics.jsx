import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  TrendingUp,
  Award,
  Plus,
  ArrowLeft,
  Trash2,
  X,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Academics.css";
import "./Pages.css";

function Academics() {
  const {
    state,
    metrics,
    addSemester,
    deleteSemester,
    addAcademicStrength,
    removeAcademicStrength,
  } = useStudent();

  const [modalOpen, setModalOpen] = useState(false);
  const [newStrength, setNewStrength] = useState("");
  const [form, setForm] = useState({
    semester: `Semester ${state.semesters.length + 1}`,
    sgpa: "",
    subjects: "6",
    status: "Current",
  });

  const handleAddSemester = (e) => {
    e.preventDefault();
    if (!form.semester.trim() || !form.sgpa) return;
    addSemester(form);
    setForm({
      semester: `Semester ${state.semesters.length + 2}`,
      sgpa: "",
      subjects: "6",
      status: "Current",
    });
    setModalOpen(false);
  };

  const handleAddStrength = (e) => {
    e.preventDefault();
    if (!newStrength.trim()) return;
    addAcademicStrength(newStrength);
    setNewStrength("");
  };

  return (
    <Layout>
      <div className="academics-page-inner">
        {/* Header */}
        <div className="page-hero">
          <div className="page-hero-left">
            <Link to="/" className="back-button" aria-label="Back to dashboard">
              <ArrowLeft size={18} />
            </Link>

            <div className="page-hero-icon">
              <BookOpen size={26} />
            </div>

            <div>
              <p className="page-eyebrow">STUDENT ACADEMICS</p>
              <h1>Academic Performance</h1>
              <p>Track your semester SGPA trends and academic core strengths.</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setForm({
                semester: `Semester ${state.semesters.length + 1}`,
                sgpa: "",
                subjects: "6",
                status: "Current",
              });
              setModalOpen(true);
            }}
          >
            <Plus size={18} />
            Add Semester
          </button>
        </div>

        {/* Summary Cards */}
        <div className="three-col-grid">
          <div className="stat-card">
            <div className="stat-card-top">
              <span className="stat-title">Average CGPA</span>
              <div className="stat-icon">
                <TrendingUp size={20} />
              </div>
            </div>
            <div className="stat-value">{metrics.avgCgpa}</div>
            <div className="stat-subtitle">Across {state.semesters.length} semesters</div>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <span className="stat-title">Semesters Recorded</span>
              <div className="stat-icon">
                <BookOpen size={20} />
              </div>
            </div>
            <div className="stat-value">{state.semesters.length}</div>
            <div className="stat-subtitle">
              {state.profile.backlogs || "0"} active backlogs
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <span className="stat-title">Academic Score</span>
              <div className="stat-icon">
                <Award size={20} />
              </div>
            </div>
            <div className="stat-value">{metrics.academicScore}%</div>
            <div className="stat-subtitle">Attendance: {state.profile.attendance || 0}%</div>
          </div>
        </div>

        {/* Semester Performance */}
        <section className="dashboard-card" style={{ marginBottom: 20 }}>
          <div className="card-heading">
            <div>
              <h2>Semester Performance</h2>
              <p>Your semester-wise SGPA progression.</p>
            </div>
          </div>

          <div className="semester-list">
            {state.semesters.map((semester, idx) => (
              <div className="semester-row" key={semester.id || semester.semester}>
                <div className="semester-name">
                  <div className="semester-number">
                    {semester.semester.split(" ")[1] || idx + 1}
                  </div>

                  <div>
                    <strong>{semester.semester}</strong>
                    <span>{semester.subjects} subjects</span>
                  </div>
                </div>

                <div className="semester-score">
                  <span>SGPA</span>
                  <strong>{Number(semester.sgpa).toFixed(2)}</strong>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "flex-end" }}>
                  <span
                    className={`badge ${semester.status === "Current" ? "badge-amber" : ""}`}
                  >
                    {semester.status}
                  </span>
                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() => deleteSemester(semester.id)}
                    title="Remove semester"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Strengths */}
        <section className="dashboard-card" style={{ marginBottom: 20 }}>
          <div className="card-heading">
            <div>
              <h2>Academic Strengths</h2>
              <p>Subjects and areas where you perform strongly.</p>
            </div>
          </div>

          <div className="strength-tags" style={{ marginBottom: 16 }}>
            {state.academicStrengths.map((item) => (
              <span
                key={item}
                style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeAcademicStrength(item)}
                  style={{
                    background: "transparent",
                    color: "inherit",
                    display: "inline-flex",
                    padding: 0,
                  }}
                  title={`Remove ${item}`}
                >
                  <X size={13} />
                </button>
              </span>
            ))}
          </div>

          <form
            onSubmit={handleAddStrength}
            style={{ display: "flex", gap: 10, maxWidth: 420 }}
          >
            <input
              type="text"
              placeholder="Add subject (e.g. Computer Networks)"
              value={newStrength}
              onChange={(e) => setNewStrength(e.target.value)}
              style={{
                flex: 1,
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: "9px 12px",
                background: "var(--cream)",
                color: "var(--text)",
              }}
            />
            <button type="submit" className="btn-secondary">
              <Plus size={16} />
              Add
            </button>
          </form>
        </section>

        {/* Bottom Note */}
        <div className="academic-note">
          <BookOpen size={18} />
          <div>
            <strong>Why does this matter?</strong>
            <p>
              Your academic performance contributes {state.settings.scoringWeights.academics}%
              of your overall competency score and placement readiness assessment.
            </p>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Semester Record</h2>
              <button type="button" className="icon-btn" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleAddSemester}>
              <div className="modal-field">
                <label>Semester Name</label>
                <input
                  type="text"
                  value={form.semester}
                  onChange={(e) => setForm({ ...form, semester: e.target.value })}
                  required
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>SGPA (0 - 10)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    placeholder="e.g. 8.95"
                    value={form.sgpa}
                    onChange={(e) => setForm({ ...form, sgpa: e.target.value })}
                    required
                  />
                </div>

                <div className="modal-field">
                  <label>Subjects</label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    value={form.subjects}
                    onChange={(e) => setForm({ ...form, subjects: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="modal-field">
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Completed">Completed</option>
                  <option value="Current">Current</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Semester
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Academics;
