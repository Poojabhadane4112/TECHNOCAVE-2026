import {
  CalendarDays,
  Circle,
} from "lucide-react";

function UpcomingTasks() {

  const tasks = [
    {
      title: "Add new project",
      date: "Today",
    },
    {
      title: "Update skills",
      date: "Tomorrow",
    },
    {
      title: "Upload certificate",
      date: "3 Sep",
    },
    {
      title: "Complete profile",
      date: "This week",
    },
  ];

  return (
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

        {tasks.map((task) => (

          <div
            className="task-item"
            key={task.title}
          >

            <Circle size={18} />

            <div>

              <strong>
                {task.title}
              </strong>

              <span>
                {task.date}
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default UpcomingTasks;