import { Link } from "react-router-dom";
import { CheckCircle2, Circle } from "lucide-react";
import { useStudent } from "../context/StudentContext";

function StudentMilestones() {
  const { state, toggleMilestone } = useStudent();

  return (
    <div className="dashboard-card milestones-card">
      <div className="card-heading">
        <div>
          <h2>Student Milestones</h2>
          <p>Your achievements and goals</p>
        </div>

        <Link to="/achievements" className="view-button">
          View All →
        </Link>
      </div>

      <div className="milestone-list">
        {state.milestones.slice(0, 5).map((milestone) => (
          <button
            type="button"
            className="milestone-item"
            key={milestone.id}
            onClick={() => toggleMilestone(milestone.id)}
            style={{ background: "transparent", textAlign: "left" }}
          >
            {milestone.completed ? (
              <CheckCircle2 className="milestone-completed" />
            ) : (
              <Circle className="milestone-pending" />
            )}

            <span
              style={{
                textDecoration: milestone.completed ? "line-through" : "none",
                color: milestone.completed ? "var(--text-secondary)" : "var(--text)",
              }}
            >
              {milestone.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default StudentMilestones;
