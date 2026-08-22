const express = require("express");
const cors = require("cors");

const tasksRoutes = require("./routes/tasks.routes");

const app = express();

const PORT = 5000;

// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());
app.use(express.json());

// ===============================
// ROOT
// ===============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Life Growth Planner API 🚀",
  });
});

// ===============================
// HEALTH CHECK
// ===============================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Life Growth API is running 🚀",
  });
});

// ===============================
// TASKS API
// ===============================

app.use("/api/tasks", tasksRoutes);

// ===============================
// SERVER
// ===============================

app.listen(PORT, () => {
  console.log(
    `🚀 Life Growth Backend running on http://localhost:${PORT}`
  );
});