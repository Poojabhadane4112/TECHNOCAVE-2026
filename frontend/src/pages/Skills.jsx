import { useMemo, useState } from "react";
import {
  Wrench,
  Plus,
  Search,
  Trash2,
  X,
  Code2,
  Users,
  TrendingUp,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

function Skills() {
  const { state, metrics, addSkill, updateSkill, deleteSkill } = useStudent();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "Technical",
    level: 70,
    tag: "Core",
  });

  const filtered = useMemo(() => {
    return state.skills.filter((skill) => {
      const matchCat = filter === "All" || skill.category === filter;
      const matchQ =
        !query.trim() ||
        skill.name.toLowerCase().includes(query.toLowerCase()) ||
        skill.tag.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [state.skills, filter, query]);

  const techCount = state.skills.filter((s) => s.category === "Technical").length;
  const softCount = state.skills.filter((s) => s.category === "Soft").length;

  const getTier = (level) => {
    if (level >= 80) return { label: "Advanced", cls: "" };
    if (level >= 65) return { label: "Proficient", cls: "badge-amber" };
    return { label: "Developing", cls: "badge-danger" };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addSkill(form);
    setForm({ name: "", category: "Technical", level: 70, tag: "Core" });
    setModalOpen(false);
  };

  return (
    <Layout>
      <div className="page-hero">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <Wrench size={26} />
          </div>
          <div>
            <p className="page-eyebrow">SKILL TRACKER</p>
            <h1>Technical &amp; Soft Skills</h1>
            <p>
              Adjust your proficiency levels in real time to update your competency
              and placement readiness scores.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => setModalOpen(true)}
        >
          <Plus size={18} />
          Add Skill
        </button>
      </div>

      {/* Summary stats */}
      <div className="three-col-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Technical Average</span>
            <div className="stat-icon">
              <Code2 size={20} />
            </div>
          </div>
          <div className="stat-value">{metrics.technicalAvg}%</div>
          <div className="stat-subtitle">{techCount} technical skills</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Soft Skills Average</span>
            <div className="stat-icon">
              <Users size={20} />
            </div>
          </div>
          <div className="stat-value">{metrics.softAvg}%</div>
          <div className="stat-subtitle">{softCount} soft skills</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Top Strength</span>
            <div className="stat-icon">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="stat-value" style={{ fontSize: 22 }}>
            {metrics.strongestAreas[0]?.name || "—"}
          </div>
          <div className="stat-subtitle">
            {metrics.strongestAreas[0]
              ? `${metrics.strongestAreas[0].level}% proficiency`
              : "Add a skill to begin"}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar-row">
        <div className="pill-tabs">
          {["All", "Technical", "Soft"].map((cat) => (
            <button
              type="button"
              key={cat}
              className={`pill-tab ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat} {cat === "All" ? `(${state.skills.length})` : ""}
            </button>
          ))}
        </div>

        <div className="inline-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Filter skills..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Skill list */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          No skills match your filter. Click &ldquo;Add Skill&rdquo; to track a new competency.
        </div>
      ) : (
        <div className="skill-grid">
          {filtered.map((skill) => {
            const tier = getTier(skill.level);
            return (
              <div className="skill-item-card" key={skill.id}>
                <div className="skill-item-top">
                  <div>
                    <h3>{skill.name}</h3>
                    <div className="skill-item-meta">
                      <span className={`badge ${tier.cls}`}>{tier.label}</span>
                      <span className="tag">{skill.category}</span>
                      <span>{skill.tag}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() => deleteSkill(skill.id)}
                    title="Delete skill"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="progress-background">
                  <div
                    className="progress-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                <div className="skill-level-row">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={skill.level}
                    onChange={(e) =>
                      updateSkill(skill.id, { level: Number(e.target.value) })
                    }
                    aria-label={`${skill.name} proficiency`}
                  />
                  <span className="skill-level-value">{skill.level}%</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Skill Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Skill</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-field">
                <label>Skill Name</label>
                <input
                  type="text"
                  placeholder="e.g. Docker, TypeScript, Public Speaking"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                    <option value="Technical">Technical</option>
                    <option value="Soft">Soft</option>
                  </select>
                </div>

                <div className="modal-field">
                  <label>Focus Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Cloud, Frontend, Core"
                    value={form.tag}
                    onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-field">
                <label>Proficiency Level: {form.level}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.level}
                  onChange={(e) =>
                    setForm({ ...form, level: Number(e.target.value) })
                  }
                  style={{ accentColor: "var(--olive)" }}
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
                  Add Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Skills;
