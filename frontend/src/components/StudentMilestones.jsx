import { CheckCircle2, Circle } from "lucide-react";

function StudentMilestones() {

  const milestones = [
    {
      title: "First Hackathon",
      completed: true,
    },
    {
      title: "Java Certification",
      completed: true,
    },
    {
      title: "5 Projects Completed",
      completed: true,
    },
    {
      title: "10 Projects",
      completed: false,
    },
    {
      title: "Internship",
      completed: false,
    },
  ];

  return (
    <div className="dashboard-card milestones-card">

      <div className="card-heading">

        <div>
          <h2>Student Milestones</h2>

          <p>
            Your achievements and goals
          </p>
        </div>

        <button className="view-button">
          View All →
        </button>

      </div>


      <div className="milestone-list">

        {milestones.map((milestone) => (

          <div
            className="milestone-item"
            key={milestone.title}
          >

            {milestone.completed ? (
              <CheckCircle2 className="milestone-completed" />
            ) : (
              <Circle className="milestone-pending" />
            )}

            <span>
              {milestone.title}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default StudentMilestones;