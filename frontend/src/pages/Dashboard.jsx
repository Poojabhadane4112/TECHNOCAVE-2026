import { useState } from "react";

import {
  TrendingUp,
  Award,
  FolderCheck,
  Target,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import "./Dashboard.css";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import CompetencyCard from "../components/CompetencyCard";

import GrowthChart from "../components/GrowthChart";
import PlacementReadiness from "../components/PlacementReadiness";
import StudentMilestones from "../components/StudentMilestones";
import UpcomingTasks from "../components/UpcomingTasks";
import QuickLinks from "../components/QuickLinks";

function Dashboard() {

  const [darkMode, setDarkMode] = useState(false);
  
  return (
    <div className={`dashboard-layout ${darkMode ? "dark-mode" : ""}`}>

      <Sidebar />

      <main className="main-content">

        <Topbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
        />

        <div className="dashboard-container">

          {/* Welcome */}
          <section className="welcome-section">

            <div>

              <h1>Welcome!</h1>

              <p className="welcome-text">
                Track your skills, analyze your competencies,
                and discover your potential.
              </p>

              <button className="profile-button">
                Continue Building
                <ArrowUpRight size={18} />
              </button>

            </div>

            <div className="welcome-decoration">
              🌿
            </div>

          </section>


          {/* Statistics */}
          <section className="stats-grid">

            <StatCard
              title="Overall Score"
              value="78/100"
              subtitle="You're doing great!"
              icon={<Target size={21} />}
            />

            <StatCard
              title="Skill Score"
              value="82%"
              subtitle="+8% this month"
              icon={<TrendingUp size={21} />}
            />

            <StatCard
              title="Projects"
              value="06"
              subtitle="4 completed"
              icon={<FolderCheck size={21} />}
            />

            <StatCard
              title="Achievements"
              value="12"
              subtitle="5 this year"
              icon={<Award size={21} />}
            />

          </section>


          {/* Competency + AI Insights */}
          <section className="dashboard-grid">

            {/* Competency */}
            <div className="dashboard-card competency-card">

              <div className="card-heading">

                <div>
                  <h2>Competency Overview</h2>

                  <p>
                    Your current competency performance
                  </p>
                </div>

                <button className="view-button">
                  View Analysis
                  <ArrowUpRight size={16} />
                </button>

              </div>


              <div className="competency-list">

                <CompetencyCard
                  name="Technical Skills"
                  score={82}
                  description="Programming and technical knowledge"
                />

                <CompetencyCard
                  name="Problem Solving"
                  score={75}
                  description="Analytical thinking and problem solving"
                />

                <CompetencyCard
                  name="Communication"
                  score={68}
                  description="Written and verbal communication"
                />

                <CompetencyCard
                  name="Leadership"
                  score={61}
                  description="Teamwork and leadership abilities"
                />

              </div>

            </div>


            {/* AI Insights */}
            <div className="dashboard-card insight-card">

              <div className="insight-top">

                <div className="insight-icon">
                  <Sparkles size={22} />
                </div>

                <span className="insight-label">
                  AI INSIGHTS
                </span>

              </div>

              <h2>
                Your technical skills are a strong highlight!
              </h2>

              <p>
                Based on your current competency profile,
                improving communication and leadership skills
                could help you build a more balanced profile.
              </p>

              <button className="insight-button">
                Explore Insights
                <ArrowUpRight size={17} />
              </button>

            </div>

          </section>


          {/* Growth + Milestones */}
          <section className="dashboard-grid">

            <GrowthChart />

            <StudentMilestones />

          </section>


          {/* Placement Readiness */}
          <PlacementReadiness />


          {/* Upcoming Tasks */}
          <UpcomingTasks />


          {/* Quick Links */}
          <QuickLinks />


          {/* Recent Activity */}
          <section className="dashboard-card activity-card">

            <div className="card-heading">

              <div>

                <h2>Recent Activity</h2>

                <p>
                  Latest updates to your profile
                </p>

              </div>

              <button className="view-button">
                View All
              </button>

            </div>


            <div className="activity-list">

              <div className="activity-item">

                <div className="activity-check">
                  ✓
                </div>

                <div>

                  <strong>
                    Profile updated
                  </strong>

                  <p>
                    Personal information was updated
                  </p>

                </div>

                <span>
                  Today
                </span>

              </div>


              <div className="activity-item">

                <div className="activity-check">
                  ✓
                </div>

                <div>

                  <strong>
                    New project added
                  </strong>

                  <p>
                    Smart Student Competency System
                  </p>

                </div>

                <span>
                  2 days ago
                </span>

              </div>


              <div className="activity-item">

                <div className="activity-check">
                  ✓
                </div>

                <div>

                  <strong>
                    Skill updated
                  </strong>

                  <p>
                    Java proficiency added to profile
                  </p>

                </div>

                <span>
                  5 days ago
                </span>

              </div>

            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;