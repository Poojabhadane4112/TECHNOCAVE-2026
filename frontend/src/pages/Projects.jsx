import { useMemo, useState } from "react";
import {
  FolderKanban,
  Plus,
  Search,
  ExternalLink,
  Code2,
  Trash2,
  Edit3,
  X,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

const EMPTY_FORM = {
  title: "",
  category: "Full Stack",
  status: "In Progress",
  date: "Dec 2026",
  description: "",
  techStack: "",
  github: "",
  demo: "",
  impact: "",
};

function Projects() {
  const { state, metrics, addProject, updateProject, deleteProject } = useStudent();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    return state.projects.filter((project) => {
      const matchStatus = filter === "All" || project.status === filter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchStatus && matchQ;
    });
  }, [state.projects, filter, query]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingId(project.id);
    setForm({
      ...project,
      techStack: (project.techStack || []).join(", "),
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const payload = {
      ...form,
      techStack: form.techStack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    if (editingId) {
      updateProject(editingId, payload);
    } else {
      addProject(payload);
    }
    setModalOpen(false);
  };

  const statusBadge = (status) => {
    if (status === "Completed") return "";
    if (status === "In Progress") return "badge-amber";
    return "badge-danger";
  };

  return (
    <Layout>
      <div className="page-hero">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <FolderKanban size={26} />
          </div>
          <div>
            <p className="page-eyebrow">PROJECT PORTFOLIO</p>
            <h1>Projects &amp; Builds</h1>
            <p>
              Showcase your engineering work, tech stacks, and measurable impact to
              boost placement readiness.
            </p>
          </div>
        </div>

        <button type="button" className="btn-primary" onClick={openAdd}>
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* Stats */}
      <div className="three-col-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Total Projects</span>
            <div className="stat-icon">
              <Layers size={20} />
            </div>
          </div>
          <div className="stat-value">{state.projects.length}</div>
          <div className="stat-subtitle">Portfolio score: {metrics.projectScore}%</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Completed</span>
            <div className="stat-icon">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="stat-value">{metrics.completedProjects}</div>
          <div className="stat-subtitle">Ready to showcase</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">In Progress</span>
            <div className="stat-icon">
              <Clock size={20} />
            </div>
          </div>
          <div className="stat-value">{metrics.inProgressProjects}</div>
          <div className="stat-subtitle">Active builds</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar-row">
        <div className="pill-tabs">
          {["All", "Completed", "In Progress", "Planned"].map((status) => (
            <button
              type="button"
              key={status}
              className={`pill-tab ${filter === status ? "active" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="inline-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search projects or tech..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">No projects match your current filter.</div>
      ) : (
        <div className="project-grid">
          {filtered.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-top">
                <div>
                  <h3>{project.title}</h3>
                  <div className="skill-item-meta">
                    <span className={`badge ${statusBadge(project.status)}`}>
                      {project.status}
                    </span>
                    <span>{project.category}</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 4 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => openEdit(project)}
                    title="Edit project"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() => deleteProject(project.id)}
                    title="Delete project"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <p className="project-desc">{project.description}</p>

              {project.impact && (
                <div className="project-impact">Impact: {project.impact}</div>
              )}

              <div className="tag-list">
                {project.techStack.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <span>{project.date}</span>
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Code2 size={14} /> Code
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} /> Live
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>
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
                <label>Project Title</label>
                <input
                  type="text"
                  placeholder="e.g. Campus Event Analytics Platform"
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
                    <option value="Full Stack">Full Stack</option>
                    <option value="Web App">Web App</option>
                    <option value="AI / ML">AI / ML</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Data Science">Data Science</option>
                  </select>
                </div>

                <div className="modal-field">
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Planned">Planned</option>
                  </select>
                </div>
              </div>

              <div className="modal-field">
                <label>Description</label>
                <textarea
                  rows="3"
                  placeholder="Describe the problem solved and your role..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  required
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>Tech Stack (comma separated)</label>
                  <input
                    type="text"
                    placeholder="React, Node.js, MongoDB"
                    value={form.techStack}
                    onChange={(e) =>
                      setForm({ ...form, techStack: e.target.value })
                    }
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
                <label>Measurable Impact</label>
                <input
                  type="text"
                  placeholder="e.g. Reduced query time by 40% for 200+ users"
                  value={form.impact}
                  onChange={(e) => setForm({ ...form, impact: e.target.value })}
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>GitHub URL</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={form.github}
                    onChange={(e) => setForm({ ...form, github: e.target.value })}
                  />
                </div>

                <div className="modal-field">
                  <label>Live Demo URL</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={form.demo}
                    onChange={(e) => setForm({ ...form, demo: e.target.value })}
                  />
                </div>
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
                  {editingId ? "Save Changes" : "Add Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Projects;
