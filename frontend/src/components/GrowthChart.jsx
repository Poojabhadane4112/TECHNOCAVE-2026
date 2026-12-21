import { Link } from "react-router-dom";
import { useStudent } from "../context/StudentContext";

function GrowthChart() {
  const { state } = useStudent();

  return (
    <div className="dashboard-card growth-card">
      <div className="card-heading">
        <div>
          <h2>Your Growth</h2>
          <p>Track your competency progress</p>
        </div>

        <Link to="/competency" className="view-button">
          View Details →
        </Link>
      </div>

      <div className="growth-chart">
        {state.growthHistory.map((item) => (
          <div className="growth-column" key={item.month}>
            <div className="growth-bar-wrapper">
              <div
                className="growth-bar"
                style={{ height: `${item.score}%` }}
              >
                <span>{item.score}</span>
              </div>
            </div>

            <span className="growth-month">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GrowthChart;
