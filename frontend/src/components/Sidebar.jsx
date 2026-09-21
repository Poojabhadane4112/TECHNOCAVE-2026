import {
  LayoutDashboard,
  User,
  BookOpen,
  Wrench,
  FolderKanban,
  Trophy,
  BarChart3,
  Sparkles,
  FileText,
  Settings,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Profile", icon: User },
    { name: "Academics", icon: BookOpen },
    { name: "Skills", icon: Wrench },
    { name: "Projects", icon: FolderKanban },
    { name: "Achievements", icon: Trophy },
    { name: "Competency Analysis", icon: BarChart3 },
    { name: "AI Insights", icon: Sparkles },
    { name: "Reports", icon: FileText },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">H</div>
        <span>HACKHEIST</span>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className={`menu-item ${
                item.name === "Dashboard" ? "active" : ""
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <Settings size={19} />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;