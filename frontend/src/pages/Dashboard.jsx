import { Link } from "react-router-dom";
import {
  TrendingUp,
  Award,
  FolderCheck,
  Target,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import "./Dashboard.css";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import CompetencyCard from "../components/CompetencyCard";
import GrowthChart from "../components/GrowthChart";
import PlacementReadiness from "../components/PlacementReadiness";
import StudentMilestones from "../components/StudentMilestones";
import UpcomingTasks from "../components/UpcomingTasks";
import QuickLinks from "../components/QuickLinks";
import { useStudent } from "../context/StudentContext";

function Dashboard() {
  const { state, metrics } = useStudent();
  const topStrength = metrics.strongestAreas[0]?.name || "Technical Skills";
  const focusArea = metrics.improvementAreas[0]?.name || "Leadership";

  return (
    <Layout>
      {/* Welcome */}
      <section className="welcome-section">
        <div>
          <h1>Welcome, {state.user.name}!</h1>

          <p className="welcome-text">
            Track your skills, analyze your competencies,
            and discover your potential.
          </p>

          <Link to="/profile" className="profile-button">
            Continue Building
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="welcome-decoration">🌿</div>
      </section>

      {/* Statistics */}
      <section className="stats-grid">
        <StatCard
          title="Overall Score"
          value={`${metrics.overallScore}/100`}
          subtitle={metrics.readinessLabel}
          icon={<Target size={21} />}
        />

        <StatCard
          title="Skill Score"
          value={`${metrics.technicalAvg}%`}
          subtitle={`${state.skills.length} skills tracked`}
          icon={<TrendingUp size={21} />}
        />

        <StatCard
          title="Projects"
          value={String(state.projects.length).padStart(2, "0")}
          subtitle={`${metrics.completedProjects} completed`}
          icon={<FolderCheck size={21} />}
        />

        <StatCard
          title="Achievements"
          value={String(state.achievements.length).padStart(2, "0")}
          subtitle={`${state.milestones.filter((m) => m.completed).length}/${state.milestones.length} milestones`}
          icon={<Award size={21} />}
        />
      </section>

      {/* Competency + AI Insights */}
      <section className="dashboard-grid">
        <div className="dashboard-card competency-card">
          <div className="card-heading">
            <div>
              <h2>Competency Overview</h2>
              <p>Your current competency performance</p>
            </div>

            <Link to="/competency" className="view-button">
              View Analysis
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="competency-list">
            <CompetencyCard
              name="Technical Skills"
              score={metrics.technicalAvg}
              description="Programming and technical knowledge"
            />

            <CompetencyCard
              name="Problem Solving"
              score={metrics.problemSolvingSkill}
              description="Analytical thinking and problem solving"
            />

            <CompetencyCard
              name="Communication"
              score={metrics.communicationSkill}
              description="Written and verbal communication"
            />

            <CompetencyCard
              name="Leadership"
              score={metrics.leadershipSkill}
              description="Teamwork and leadership abilities"
            />
          </div>
        </div>

        <div className="dashboard-card insight-card">
          <div>
            <div className="insight-top">
              <div className="insight-icon">
                <Sparkles size={22} />
              </div>

              <span className="insight-label">AI INSIGHTS</span>
            </div>

            <h2>{topStrength} is your strongest highlight!</h2>

            <p>
              Based on your current competency profile, strengthening{" "}
              <strong>{focusArea}</strong> will help build a more balanced
              portfolio for {state.user.targetRole} roles.
            </p>
          </div>

          <Link to="/insights" className="insight-button">
            Explore Insights
            <ArrowUpRight size={17} />
          </Link>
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
            <p>Latest updates to your profile</p>
          </div>

          <Link to="/reports" className="view-button">
            View Report
          </Link>
        </div>

        <div className="activity-list">
          {state.activities.slice(0, 5).map((item) => (
            <div className="activity-item" key={item.id}>
              <div className="activity-check">✓</div>

              <div>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>

              <span>{item.time}</span>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default Dashboard;
