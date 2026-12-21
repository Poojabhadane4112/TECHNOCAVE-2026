import { useState } from "react";
import {
  Settings as SettingsIcon,
  Save,
  RotateCcw,
  Download,
  User,
  SlidersHorizontal,
  Bell,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      className={`toggle-switch ${checked ? "active" : ""}`}
      onClick={() => onChange(!checked)}
      aria-label={label}
      aria-pressed={checked}
    >
      <div className="toggle-circle" />
    </button>
  );
}

function Settings() {
  const {
    state,
    darkMode,
    setDarkMode,
    updateUser,
    updateSettings,
    resetAllData,
  } = useStudent();

  const [userForm, setUserForm] = useState(state.user);
  const [weights, setWeights] = useState(state.settings.scoringWeights);
  const [savedMsg, setSavedMsg] = useState("");

  const totalWeight =
    Number(weights.academics) +
    Number(weights.technical) +
    Number(weights.projects) +
    Number(weights.softSkills);

  const handleSave = (e) => {
    e.preventDefault();
    updateUser(userForm);
    updateSettings({ scoringWeights: weights });
    setSavedMsg("Settings saved successfully");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hackheist-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (window.confirm("Reset all Hackheist data back to the default sample profile?")) {
      resetAllData();
      window.location.reload();
    }
  };

  return (
    <Layout>
      <div className="page-hero">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <SettingsIcon size={26} />
          </div>
          <div>
            <p className="page-eyebrow">PREFERENCES</p>
            <h1>Settings &amp; Configuration</h1>
            <p>
              Customize your account details, theme, notifications, and competency
              scoring weights.
            </p>
          </div>
        </div>

        {savedMsg && <span className="toast-saved">✓ {savedMsg}</span>}
      </div>

      <form onSubmit={handleSave}>
        <div className="two-col-grid">
          {/* Account Info */}
          <section className="dashboard-card">
            <div className="card-heading">
              <div>
                <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <User size={18} /> Account Details
                </h2>
                <p>Displayed in your header and progress reports</p>
              </div>
            </div>

            <div className="modal-form">
              <div className="modal-field">
                <label>Display Name</label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="modal-field">
                <label>Email Address</label>
                <input
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  required
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>Target Career Role</label>
                  <input
                    type="text"
                    value={userForm.targetRole}
                    onChange={(e) =>
                      setUserForm({ ...userForm, targetRole: e.target.value })
                    }
                  />
                </div>

                <div className="modal-field">
                  <label>Graduation Year</label>
                  <input
                    type="text"
                    value={userForm.graduationYear}
                    onChange={(e) =>
                      setUserForm({ ...userForm, graduationYear: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="modal-field">
                <label>Short Bio</label>
                <textarea
                  rows="3"
                  value={userForm.bio}
                  onChange={(e) => setUserForm({ ...userForm, bio: e.target.value })}
                />
              </div>
            </div>
          </section>

          {/* Appearance & Notifications */}
          <section className="dashboard-card">
            <div className="card-heading">
              <div>
                <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Bell size={18} /> Appearance &amp; Alerts
                </h2>
                <p>Control theme and notification preferences</p>
              </div>
            </div>

            <div className="setting-row">
              <div>
                <strong>Dark Mode</strong>
                <span>Use the deep olive dark theme across all pages</span>
              </div>
              <Toggle
                checked={darkMode}
                onChange={setDarkMode}
                label="Toggle dark mode"
              />
            </div>

            <div className="setting-row">
              <div>
                <strong>Email Notifications</strong>
                <span>Alerts for new milestones and profile reminders</span>
              </div>
              <Toggle
                checked={state.settings.emailNotifications}
                onChange={(v) => updateSettings({ emailNotifications: v })}
                label="Toggle email notifications"
              />
            </div>

            <div className="setting-row">
              <div>
                <strong>Weekly Progress Digest</strong>
                <span>Summary of score trends and completed tasks</span>
              </div>
              <Toggle
                checked={state.settings.weeklyDigest}
                onChange={(v) => updateSettings({ weeklyDigest: v })}
                label="Toggle weekly digest"
              />
            </div>

            <div className="setting-row">
              <div>
                <strong>AI Suggestions</strong>
                <span>Display RAG-based growth recommendations</span>
              </div>
              <Toggle
                checked={state.settings.aiSuggestions}
                onChange={(v) => updateSettings({ aiSuggestions: v })}
                label="Toggle AI suggestions"
              />
            </div>
          </section>
        </div>

        {/* Scoring weights */}
        <section className="dashboard-card" style={{ marginBottom: 20 }}>
          <div className="card-heading">
            <div>
              <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <SlidersHorizontal size={18} /> Competency Scoring Weights
              </h2>
              <p>Adjust how each pillar impacts your overall placement readiness score</p>
            </div>
            <span className={`badge ${totalWeight === 100 ? "" : "badge-amber"}`}>
              Total: {totalWeight}%
            </span>
          </div>

          <div className="two-col-grid" style={{ marginBottom: 0 }}>
            {[
              { key: "academics", label: "Academics Weight" },
              { key: "technical", label: "Technical Skills Weight" },
              { key: "projects", label: "Projects Weight" },
              { key: "softSkills", label: "Soft Skills Weight" },
            ].map((item) => (
              <div key={item.key} className="compact-row" style={{ flexDirection: "column", alignItems: "stretch" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <strong>{item.label}</strong>
                  <span style={{ color: "var(--olive-dark)", fontWeight: 700 }}>
                    {weights[item.key]}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={weights[item.key]}
                  onChange={(e) =>
                    setWeights({ ...weights, [item.key]: Number(e.target.value) })
                  }
                  style={{ accentColor: "var(--olive)" }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div className="toolbar-row">
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="btn-secondary" onClick={handleExportBackup}>
              <Download size={16} />
              Export Backup JSON
            </button>
            <button type="button" className="btn-danger" onClick={handleReset}>
              <RotateCcw size={16} />
              Reset Sample Data
            </button>
          </div>

          <button type="submit" className="btn-primary">
            <Save size={16} />
            Save Preferences
          </button>
        </div>
      </form>
    </Layout>
  );
}

export default Settings;
