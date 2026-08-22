const express = require("express");

const router = express.Router();

// Temporary tasks data
let tasks = [
  {
    id: 1,
    title: "Learn Backend",
    description: "Learn Node.js and Express",
    completed: false,
  },
];

// GET /api/tasks
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: tasks,
  });
});

// POST /api/tasks
router.post("/", (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Task title is required",
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    description: description || "",
    completed: false,
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: newTask,
  });
});

// PATCH /api/tasks/:id
router.patch("/:id", (req, res) => {
  const taskId = Number(req.params.id);

  const task = tasks.find((task) => task.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) {
    task.title = title;
  }

  if (description !== undefined) {
    task.description = description;
  }

  if (completed !== undefined) {
    task.completed = completed;
  }

  res.json({
    success: true,
    message: "Task updated successfully",
    data: task,
  });
});

// DELETE /api/tasks/:id
router.delete("/:id", (req, res) => {
  const taskId = Number(req.params.id);

  const taskExists = tasks.some((task) => task.id === taskId);

  if (!taskExists) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  tasks = tasks.filter((task) => task.id !== taskId);

  res.json({
    success: true,
    message: "Task deleted successfully",
  });
});

module.exports = router;