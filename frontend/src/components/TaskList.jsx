import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onEdit, onDelete, onComplete, loadingId }) => {
  if (!tasks.length) {
    return (
      <section className="panel list-panel">
        <h2>Task List</h2>
        <p className="empty-state">No tasks yet. Add your first one above.</p>
      </section>
    );
  }

  return (
    <section className="panel list-panel">
      <h2>Task List</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onComplete={onComplete}
            loadingId={loadingId}
          />
        ))}
      </ul>
    </section>
  );
};

export default TaskList;
