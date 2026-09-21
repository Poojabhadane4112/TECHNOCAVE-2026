import { Bell, Search, Sun, Moon } from "lucide-react";

function Topbar({ darkMode, setDarkMode }) {
  return (
    <header className="topbar">

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search anything..."
        />

      </div>


      <div className="topbar-right">

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          <Sun size={17} />

          <div className={`toggle-switch ${darkMode ? "active" : ""}`}>
            <div className="toggle-circle"></div>
          </div>

          <Moon size={17} />
        </button>


        {/* Notification */}
        <button className="notification-btn">

          <Bell size={20} />

          <span className="notification-dot"></span>

        </button>


        {/* Profile */}
        <div className="profile-mini">

          <div className="avatar">
            P
          </div>

          <div>
            <strong>Pooja</strong>
            <span>Student</span>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Topbar;