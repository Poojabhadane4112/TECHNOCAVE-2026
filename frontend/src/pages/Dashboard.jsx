import { useState } from "react";

import {
  TrendingUp,
  Award,
  FolderCheck,
  Target,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  Link,
  UserRound,
  FolderPlus,
  FileText,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import CompetencyCard from "../components/CompetencyCard";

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

          {/* Welcome Section */}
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
              className="score-card"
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


          {/* Main Dashboard Grid */}
          <section className="dashboard-grid">


            {/* Competency Overview */}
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
                 <h3> Your Progress</h3>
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


            {/* Upcoming Tasks */}
            <div className="dashboard-card upcoming-card">

              <div className="card-heading">

                <div>
                  <h2>Upcoming Tasks</h2>

                  <p>
                    Stay on track with your goals
                  </p>
                </div>

                <CalendarDays size={21} />

              </div>


              <div className="task-list">

                <div className="task-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>Add new project</strong>
                    <span>Today</span>
                  </div>
                </div>

                <div className="task-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>Update skills</strong>
                    <span>Tomorrow</span>
                  </div>
                </div>

                <div className="task-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>Upload certificate</strong>
                    <span>3 Sep</span>
                  </div>
                </div>

                <div className="task-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>Complete profile</strong>
                    <span>This week</span>
                  </div>
                </div>

              </div>

            </div>


          </section>


          {/* Quick Links */}
          <section className="dashboard-card quick-links-card">

            <div className="card-heading">

              <div>
                <h2>Quick Links</h2>

                <p>
                  Jump directly to important areas
                </p>
              </div>

              <Link size={21} />

            </div>


            <div className="quick-links-grid">

              <div className="quick-link">
                <div className="quick-link-icon">
                  <UserRound size={20} />
                </div>

                <div>
                  <strong>Update Profile</strong>
                  <span>Keep your information current</span>
                </div>
              </div>


              <div className="quick-link">
                <div className="quick-link-icon">
                  <FolderPlus size={20} />
                </div>

                <div>
                  <strong>Add Project</strong>
                  <span>Showcase your work</span>
                </div>
              </div>


              <div className="quick-link">
                <div className="quick-link-icon">
                  <Sparkles size={20} />
                </div>

                <div>
                  <strong>Explore Insights</strong>
                  <span>Get personalized recommendations</span>
                </div>
              </div>


              <div className="quick-link">
                <div className="quick-link-icon">
                  <FileText size={20} />
                </div>

                <div>
                  <strong>Download Report</strong>
                  <span>Generate your profile report</span>
                </div>
              </div>

            </div>

          </section>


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
                  <strong>Profile updated</strong>
                  <p>
                    Personal information was updated
                  </p>
                </div>

                <span>Today</span>

              </div>


              <div className="activity-item">

                <div className="activity-check">
                  ✓
                </div>

                <div>
                  <strong>New project added</strong>
                  <p>
                    Smart Student Competency System
                  </p>
                </div>

                <span>2 days ago</span>

              </div>


              <div className="activity-item">

                <div className="activity-check">
                  ✓
                </div>

                <div>
                  <strong>Skill updated</strong>
                  <p>
                    Java proficiency added to profile
                  </p>
                </div>

                <span>5 days ago</span>

              </div>

            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;