const Task = require("../models/Task");

const createTask = async (req, res) => {
  try {
    const { title, description = "" } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Task title is required." });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description.trim(),
    });

    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create task.", error: error.message });
  }
};

const getTasks = async (_req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch tasks.", error: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (typeof title === "string" && !title.trim()) {
      return res.status(400).json({ message: "Task title must not be empty." });
    }

    const existingTask = await Task.findById(id);

    if (!existingTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (typeof title === "string") {
      existingTask.title = title.trim();
    }

    if (typeof description === "string") {
      existingTask.description = description.trim();
    }

    const updatedTask = await existingTask.save();
    return res.status(200).json(updatedTask);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update task.", error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    return res.status(200).json({ message: "Task deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete task.", error: error.message });
  }
};

const completeTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    if (task.completed) {
      return res.status(400).json({ message: "Task is already completed." });
    }

    task.completed = true;
    task.completedAt = new Date();

    const completedTask = await task.save();
    return res.status(200).json(completedTask);
  } catch (error) {
    return res.status(500).json({ message: "Failed to complete task.", error: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  completeTask,
};
