import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useStudent } from "../context/StudentContext";

function Layout({ children }) {
  const { darkMode, setDarkMode } = useStudent();

  return (
    <div className={`dashboard-layout ${darkMode ? "dark-mode" : ""}`}>
      <Sidebar />
      <main className="main-content">
        <Topbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="dashboard-container">{children}</div>
      </main>
    </div>
  );
}

export default Layout;
