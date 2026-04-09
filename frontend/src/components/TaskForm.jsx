import { useEffect, useState } from "react";

const initialFormState = {
  title: "",
  description: "",
};

const TaskForm = ({ onSubmit, editingTask, onCancelEdit, loading }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description || "",
      });
      setFormError("");
      return;
    }

    setFormData(initialFormState);
    setFormError("");
  }, [editingTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setFormError("Title is required.");
      return;
    }

    setFormError("");
    await onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
    });

    if (!editingTask) {
      setFormData(initialFormState);
    }
  };

  return (
    <section className="panel form-panel">
      <h2>{editingTask ? "Edit Task" : "Create Task"}</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Optional details..."
          rows={4}
        />

        {formError ? <p className="error-text">{formError}</p> : null}

        <div className="button-row">
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : editingTask ? "Update Task" : "Add Task"}
          </button>

          {editingTask ? (
            <button type="button" className="secondary" onClick={onCancelEdit} disabled={loading}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
};

export default TaskForm;
