import { useMemo, useState } from "react";
import {
  Trophy,
  Award,
  Medal,
  Plus,
  Trash2,
  X,
  CheckCircle2,
  Circle,
  Target,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

function Achievements() {
  const {
    state,
    metrics,
    addAchievement,
    deleteAchievement,
    toggleMilestone,
    addMilestone,
  } = useStudent();

  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [newMilestone, setNewMilestone] = useState("");
  const [form, setForm] = useState({
    title: "",
    category: "Certification",
    issuer: "",
    date: "Dec 2026",
    badge: "Verified",
    description: "",
  });

  const categories = ["All", "Hackathon", "Certification", "Award", "Competition", "Leadership"];

  const filtered = useMemo(() => {
    return state.achievements.filter(
      (a) => filter === "All" || a.category === filter
    );
  }, [state.achievements, filter]);

  const completedMilestones = state.milestones.filter((m) => m.completed).length;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addAchievement(form);
    setForm({
      title: "",
      category: "Certification",
      issuer: "",
      date: "Dec 2026",
      badge: "Verified",
      description: "",
    });
    setModalOpen(false);
  };

  const handleMilestoneSubmit = (e) => {
    e.preventDefault();
    if (!newMilestone.trim()) return;
    addMilestone(newMilestone);
    setNewMilestone("");
  };

  return (
    <Layout>
      <div className="page-hero">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <Trophy size={26} />
          </div>
          <div>
            <p className="page-eyebrow">RECOGNITION &amp; GOALS</p>
            <h1>Achievements &amp; Milestones</h1>
            <p>
              Keep verified certifications, hackathon wins, awards, and personal
              career milestones in one place.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => setModalOpen(true)}
        >
          <Plus size={18} />
          Add Achievement
        </button>
      </div>

      {/* Stats */}
      <div className="three-col-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Total Achievements</span>
            <div className="stat-icon">
              <Award size={20} />
            </div>
          </div>
          <div className="stat-value">{state.achievements.length}</div>
          <div className="stat-subtitle">Profile impact: {metrics.achievementScore}%</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Certifications</span>
            <div className="stat-icon">
              <Medal size={20} />
            </div>
          </div>
          <div className="stat-value">
            {state.achievements.filter((a) => a.category === "Certification").length}
          </div>
          <div className="stat-subtitle">Verified credentials</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Milestones Done</span>
            <div className="stat-icon">
              <Target size={20} />
            </div>
          </div>
          <div className="stat-value">
            {completedMilestones}/{state.milestones.length}
          </div>
          <div className="stat-subtitle">
            {Math.round(
              (completedMilestones / Math.max(1, state.milestones.length)) * 100
            )}
            % completed
          </div>
        </div>
      </div>

      {/* Filter pills */}
      <div className="toolbar-row">
        <div className="pill-tabs">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`pill-tab ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="two-col-grid" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
        {/* Achievement cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {filtered.length === 0 ? (
            <div className="empty-state">No achievements in this category yet.</div>
          ) : (
            filtered.map((item) => (
              <div className="achievement-card" key={item.id}>
                <div className="achievement-top">
                  <div style={{ display: "flex", gap: 13 }}>
                    <div className="achievement-icon">
                      <Trophy size={20} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <div className="achievement-issuer">
                        {item.issuer} · {item.date}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() => deleteAchievement(item.id)}
                    title="Delete achievement"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <p className="project-desc">{item.description}</p>

                <div className="tag-list">
                  <span className="badge">{item.category}</span>
                  {item.badge && <span className="badge badge-amber">{item.badge}</span>}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Milestones tracker */}
        <div className="dashboard-card" style={{ alignSelf: "start" }}>
          <div className="card-heading">
            <div>
              <h2>Career Milestones</h2>
              <p>Click any goal to mark complete</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
            {state.milestones.map((m) => (
              <button
                type="button"
                key={m.id}
                className={`milestone-toggle-btn ${m.completed ? "done" : ""}`}
                onClick={() => toggleMilestone(m.id)}
              >
                {m.completed ? (
                  <CheckCircle2 size={19} style={{ color: "var(--olive)", flexShrink: 0 }} />
                ) : (
                  <Circle size={19} style={{ color: "var(--text-secondary)", flexShrink: 0 }} />
                )}
                <span>{m.title}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleMilestoneSubmit} style={{ display: "flex", gap: 8 }}>
            <input
              type="text"
              placeholder="New milestone..."
              value={newMilestone}
              onChange={(e) => setNewMilestone(e.target.value)}
              style={{
                flex: 1,
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: "9px 12px",
                background: "var(--cream)",
                color: "var(--text)",
                fontSize: 13.5,
              }}
            />
            <button type="submit" className="btn-primary" style={{ height: 40 }}>
              Add
            </button>
          </form>
        </div>
      </div>

      {/* Add Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Achievement</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleAdd}>
              <div className="modal-field">
                <label>Title</label>
                <input
                  type="text"
                  placeholder="e.g. Winner — National Code Sprint"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  >
                    <option value="Hackathon">Hackathon</option>
                    <option value="Certification">Certification</option>
                    <option value="Award">Award</option>
                    <option value="Competition">Competition</option>
                    <option value="Leadership">Leadership</option>
                  </select>
                </div>

                <div className="modal-field">
                  <label>Badge / Honor</label>
                  <input
                    type="text"
                    placeholder="e.g. 1st Place, Verified"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>Issuer / Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. AWS, Google, University"
                    value={form.issuer}
                    onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                    required
                  />
                </div>

                <div className="modal-field">
                  <label>Date</label>
                  <input
                    type="text"
                    placeholder="Dec 2026"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-field">
                <label>Description</label>
                <textarea
                  rows="3"
                  placeholder="What did you accomplish?"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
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
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Achievements;
