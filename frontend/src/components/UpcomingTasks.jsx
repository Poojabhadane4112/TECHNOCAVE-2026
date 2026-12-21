import { CalendarDays, CheckCircle2, Circle } from "lucide-react";
import { useStudent } from "../context/StudentContext";

function UpcomingTasks() {
  const { state, toggleTask } = useStudent();

  return (
    <div className="dashboard-card upcoming-card">
      <div className="card-heading">
        <div>
          <h2>Upcoming Tasks</h2>
          <p>Stay on track with your goals</p>
        </div>

        <CalendarDays size={21} />
      </div>

      <div className="task-list">
        {state.tasks.map((task) => (
          <button
            type="button"
            className="task-item"
            key={task.id}
            onClick={() => toggleTask(task.id)}
            style={{ background: "transparent", width: "100%", textAlign: "left" }}
          >
            {task.done ? <CheckCircle2 size={18} /> : <Circle size={18} />}

            <div>
              <strong
                style={{
                  textDecoration: task.done ? "line-through" : "none",
                  color: task.done ? "var(--text-secondary)" : "var(--text)",
                }}
              >
                {task.title}
              </strong>

              <span>{task.done ? "Completed" : task.date}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default UpcomingTasks;
