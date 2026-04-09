import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
  completeTask,
} from "../services/taskService";

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingId, setLoadingId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const loadTasks = async () => {
    try {
      setErrorMessage("");
      const data = await fetchTasks();
      setTasks(data);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setErrorMessage("");

      if (editingTask) {
        await updateTask(editingTask._id, formData);
        setEditingTask(null);
      } else {
        await createTask(formData);
      }

      await loadTasks();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setLoadingId(id);
      setErrorMessage("");
      await deleteTask(id);
      await loadTasks();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoadingId("");
    }
  };

  const handleComplete = async (id) => {
    try {
      setLoadingId(id);
      setErrorMessage("");
      await completeTask(id);
      await loadTasks();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoadingId("");
    }
  };

  return (
    <main className="task-page">
      <header>
        <p className="eyebrow">TaskFlow Workspace</p>
        <h1>Task Management Dashboard</h1>
        <p className="intro">
          Plan, update, and complete your tasks with full database persistence.
        </p>
      </header>

      {errorMessage ? <p className="api-error">{errorMessage}</p> : null}

      <div className="grid">
        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
          loading={loading}
        />

        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={handleDelete}
          onComplete={handleComplete}
          loadingId={loadingId}
        />
      </div>
    </main>
  );
};

export default TaskPage;
