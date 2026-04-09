const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const buildError = async (response, fallbackMessage) => {
  let message = fallbackMessage;

  try {
    const data = await response.json();
    message = data.message || fallbackMessage;
  } catch {
    message = fallbackMessage;
  }

  throw new Error(message);
};

export const fetchTasks = async () => {
  const response = await fetch(`${API_BASE_URL}/tasks`);

  if (!response.ok) {
    await buildError(response, "Could not load tasks.");
  }

  return response.json();
};

export const createTask = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    await buildError(response, "Could not create task.");
  }

  return response.json();
};

export const updateTask = async (id, payload) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    await buildError(response, "Could not update task.");
  }

  return response.json();
};

export const deleteTask = async (id) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    await buildError(response, "Could not delete task.");
  }

  return response.json();
};

export const completeTask = async (id) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}/complete`, {
    method: "PATCH",
  });

  if (!response.ok) {
    await buildError(response, "Could not complete task.");
  }

  return response.json();
};
