import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Search, Sun, Moon, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useStudent } from "../context/StudentContext";

const NAV_TARGETS = [
  { label: "Dashboard", path: "/", keywords: "home overview stats welcome" },
  { label: "Profile", path: "/profile", keywords: "education college cgpa academic info" },
  { label: "Academics", path: "/academics", keywords: "semester sgpa cgpa subjects grades" },
  { label: "Skills", path: "/skills", keywords: "technical soft skills proficiency java react python" },
  { label: "Projects", path: "/projects", keywords: "portfolio github demo build completed" },
  { label: "Achievements", path: "/achievements", keywords: "awards hackathon certificate milestones" },
  { label: "Competency Analysis", path: "/competency", keywords: "score radar placement readiness analysis" },
  { label: "AI Insights", path: "/insights", keywords: "rag assistant chat recommendations roadmap" },
  { label: "Reports", path: "/reports", keywords: "export pdf print csv progress summary" },
  { label: "Settings", path: "/settings", keywords: "theme weights notifications account reset" },
];

function Topbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const { state } = useStudent();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const initials = (state.user.name || "P").trim().charAt(0).toUpperCase();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const navMatches = NAV_TARGETS.filter(
      (n) => n.label.toLowerCase().includes(q) || n.keywords.includes(q)
    ).map((n) => ({ type: "Page", title: n.label, path: n.path }));

    const skillMatches = state.skills
      .filter((s) => s.name.toLowerCase().includes(q))
      .slice(0, 3)
      .map((s) => ({ type: "Skill", title: `${s.name} (${s.level}%)`, path: "/skills" }));

    const projectMatches = state.projects
      .filter((p) => p.title.toLowerCase().includes(q))
      .slice(0, 3)
      .map((p) => ({ type: "Project", title: p.title, path: "/projects" }));

    return [...navMatches, ...skillMatches, ...projectMatches].slice(0, 7);
  }, [query, state.skills, state.projects]);

  const handleSelect = (path) => {
    setQuery("");
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <header className="topbar">
      <div className="search-wrapper">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search pages, skills, projects..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
          />
        </div>

        {searchOpen && query.trim() && (
          <div className="search-dropdown">
            {results.length === 0 ? (
              <div className="search-empty">No matches for &ldquo;{query}&rdquo;</div>
            ) : (
              results.map((item, idx) => (
                <button
                  type="button"
                  className="search-result-item"
                  key={`${item.type}-${item.title}-${idx}`}
                  onMouseDown={() => handleSelect(item.path)}
                >
                  <div>
                    <span className="search-result-type">{item.type}</span>
                    <strong>{item.title}</strong>
                  </div>
                  <ArrowUpRight size={15} />
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          <Sun size={17} />
          <div className={`toggle-switch ${darkMode ? "active" : ""}`}>
            <div className="toggle-circle"></div>
          </div>
          <Moon size={17} />
        </button>

        <div className="notif-wrapper">
          <button
            type="button"
            className="notification-btn"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

          {notifOpen && (
            <div className="notif-dropdown">
              <div className="notif-header">
                <strong>Recent Updates</strong>
                <button type="button" onClick={() => setNotifOpen(false)}>Close</button>
              </div>
              {state.activities.slice(0, 4).map((act) => (
                <div className="notif-item" key={act.id}>
                  <CheckCircle2 size={16} />
                  <div>
                    <strong>{act.title}</strong>
                    <span>{act.description} · {act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Link to="/profile" className="profile-mini" title="Open profile">
          <div className="avatar">{initials}</div>
          <div>
            <strong>{state.user.name}</strong>
            <span>{state.user.role}</span>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Topbar;
