function PlacementReadiness() {
  const skills = [
    {
      name: "Technical Skills",
      score: 82,
    },
    {
      name: "Communication",
      score: 68,
    },
    {
      name: "Projects",
      score: 85,
    },
    {
      name: "Problem Solving",
      score: 75,
    },
  ];

  return (
    <div className="dashboard-card placement-card">

      <div className="card-heading">

        <div>
          <h2>Placement Readiness</h2>

          <p>
            Your current placement preparation
          </p>
        </div>

        <span className="placement-status">
          On Track
        </span>

      </div>


      <div className="placement-content">

        {/* Readiness Score */}

        <div className="readiness-circle">

          <div className="readiness-inner">

            <strong>78%</strong>

            <span>
              Ready
            </span>

          </div>

        </div>


        {/* Skills */}

        <div className="placement-skills">

          {skills.map((skill) => (

            <div
              className="placement-skill"
              key={skill.name}
            >

              <div className="placement-skill-header">

                <span>
                  {skill.name}
                </span>

                <strong>
                  {skill.score}%
                </strong>

              </div>


              <div className="progress-background">

                <div
                  className="progress-fill"
                  style={{
                    width: `${skill.score}%`,
                  }}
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