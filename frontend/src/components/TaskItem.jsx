const TaskItem = ({ task, onEdit, onDelete, onComplete, loadingId }) => {
  const isLoading = loadingId === task._id;

  return (
    <li className={`task-item ${task.completed ? "done" : "pending"}`}>
      <div className="task-content">
        <h3>{task.title}</h3>
        <p>{task.description || "No description"}</p>
        <span className={`status-pill ${task.completed ? "completed" : "pending"}`}>
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="task-actions">
        <button type="button" className="secondary" onClick={() => onEdit(task)} disabled={isLoading}>
          Edit
        </button>

        <button type="button" className="danger" onClick={() => onDelete(task._id)} disabled={isLoading}>
          Delete
        </button>

        <button
          type="button"
          onClick={() => onComplete(task._id)}
          disabled={isLoading || task.completed}
          title={task.completed ? "Task is already completed" : "Mark as complete"}
        >
          {isLoading ? "Working..." : "Mark Complete"}
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
