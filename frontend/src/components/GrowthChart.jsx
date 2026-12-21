function GrowthChart() {
  const growthData = [
    { month: "Jan", score: 42 },
    { month: "Feb", score: 60 },
    { month: "Mar", score: 72 },
    { month: "Apr", score: 68 },
    { month: "May", score: 84 },
    { month: "Jun", score: 92 },
  ];

  return (
    <div className="dashboard-card growth-card">

      <div className="card-heading">

        <div>
          <h2>Your Growth</h2>
          <p>Track your competency progress</p>
        </div>

        <button className="view-button">
          View Details →
        </button>

      </div>


      <div className="growth-chart">

        {growthData.map((item) => (

          <div
            className="growth-column"
            key={item.month}
          >

            <div className="growth-bar-wrapper">

              <div
                className="growth-bar"
                style={{
                  height: `${item.score}%`,
                }}
              >

                <span>{item.score}</span>

              </div>

            </div>


            <span className="growth-month">
              {item.month}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default GrowthChart;