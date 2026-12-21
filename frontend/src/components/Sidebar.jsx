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

import {
  Link,
  useLocation,
} from "react-router-dom";


function Sidebar() {

  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      name: "Profile",
      icon: User,
      path: "/profile",
    },
    {
      name: "Academics",
      icon: BookOpen,
      path: "/academics",
    },
    {
      name: "Skills",
      icon: Wrench,
      path: "/skills",
    },
    {
      name: "Projects",
      icon: FolderKanban,
      path: "/projects",
    },
    {
      name: "Achievements",
      icon: Trophy,
      path: "/achievements",
    },
    {
      name: "Competency Analysis",
      icon: BarChart3,
      path: "/competency",
    },
    {
      name: "AI Insights",
      icon: Sparkles,
      path: "/insights",
    },
    {
      name: "Reports",
      icon: FileText,
      path: "/reports",
    },
  ];


  return (

    <aside className="sidebar">

      <div className="logo">

        <div className="logo-icon">
          H
        </div>

        <span>
          HACKHEIST
        </span>

      </div>


      <nav className="sidebar-menu">

        {menuItems.map((item) => {

          const Icon = item.icon;

          const isActive =
            location.pathname === item.path;


          return (

            <Link
              key={item.name}
              to={item.path}
              className={`menu-item ${
                isActive ? "active" : ""
              }`}
            >

              <Icon size={21} />

              <span>
                {item.name}
              </span>

            </Link>

          );

        })}

      </nav>


      <div className="sidebar-bottom">

        <Link
          to="/settings"
          className={`menu-item ${
            location.pathname === "/settings"
              ? "active"
              : ""
          }`}
        >

          <Settings size={21} />

          <span>
            Settings
          </span>

        </Link>

      </div>

    </aside>

  );
}

export default Sidebar;