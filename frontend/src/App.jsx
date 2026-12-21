import { BrowserRouter, Routes, Route } from "react-router-dom";

import { StudentProvider } from "./context/StudentContext";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Academics from "./pages/Academics";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import CompetencyAnalysis from "./pages/CompetencyAnalysis";
import AIInsights from "./pages/AIInsights";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/competency" element={<CompetencyAnalysis />} />
          <Route path="/insights" element={<AIInsights />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
