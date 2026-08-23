const express = require("express");
const prisma = require("../lib/prisma");

const router = express.Router();

// =====================================================
// GET ALL TASKS
// GET /api/tasks
// =====================================================

router.get("/", async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    console.error("GET TASKS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
});

// =====================================================
// CREATE TASK
// POST /api/tasks
// =====================================================

router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      plannerDate,
      planId,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description || "",
        plannerDate: plannerDate || null,
        planId: planId || null,
      },
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
});

// =====================================================
// UPDATE TASK
// PATCH /api/tasks/:id
// =====================================================

router.patch("/:id", async (req, res) => {
  try {
    const taskId = Number(req.params.id);

    if (!Number.isInteger(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const existingTask = await prisma.task.findUnique({
      where: {
        id: taskId,
      },
    });

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const {
      title,
      description,
      completed,
      plannerDate,
      planId,
    } = req.body;

    const data = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot be empty",
        });
      }

      data.title = title.trim();
    }

    if (description !== undefined) {
      data.description = description;
    }

    if (completed !== undefined) {
      data.completed = Boolean(completed);
    }

    if (plannerDate !== undefined) {
      data.plannerDate = plannerDate || null;
    }

    if (planId !== undefined) {
      data.planId = planId || null;
    }

    const updatedTask = await prisma.task.update({
      where: {
        id: taskId,
      },
      data,
    });

    res.json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
});

// =====================================================
// DELETE TASK
// DELETE /api/tasks/:id
// =====================================================

router.delete("/:id", async (req, res) => {
  try {
    const taskId = Number(req.params.id);

    if (!Number.isInteger(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const existingTask = await prisma.task.findUnique({
      where: {
        id: taskId,
      },
    });

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await prisma.task.delete({
      where: {
        id: taskId,
      },
    });

    res.json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
});

module.exports = router;