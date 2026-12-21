import { useStudent } from "../context/StudentContext";

function PlacementReadiness() {
  const { metrics } = useStudent();

  const degrees = Math.round((metrics.overallScore / 100) * 360);

  const skills = [
    { name: "Technical Skills", score: metrics.technicalAvg },
    { name: "Communication", score: metrics.communicationSkill },
    { name: "Projects", score: metrics.projectScore },
    { name: "Academics", score: metrics.academicScore },
  ];

  return (
    <div className="dashboard-card placement-card">
      <div className="card-heading">
        <div>
          <h2>Placement Readiness</h2>
          <p>Your current placement preparation</p>
        </div>

        <span className="placement-status">{metrics.readinessLabel}</span>
      </div>

      <div className="placement-content">
        <div
          className="readiness-circle"
          style={{
            background: `conic-gradient(var(--olive) 0deg ${degrees}deg, var(--border) ${degrees}deg 360deg)`,
          }}
        >
          <div className="readiness-inner">
            <strong>{metrics.overallScore}%</strong>
            <span>Ready</span>
          </div>
        </div>

        <div className="placement-skills">
          {skills.map((skill) => (
            <div className="placement-skill" key={skill.name}>
              <div className="placement-skill-header">
                <span>{skill.name}</span>
                <strong>{skill.score}%</strong>
              </div>

              <div className="progress-background">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PlacementReadiness;
