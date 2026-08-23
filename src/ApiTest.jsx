import { useEffect, useState } from "react";
import { getTasks, createTask } from "./utils/api";

export default function ApiTest() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function handleCreateTask() {
    try {
      const newTask = await createTask({
        title: "Test from React",
        description: "This task came from the React frontend",
      });

      setTasks((current) => [newTask, ...current]);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>Backend API Test</h1>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <button onClick={handleCreateTask}>
        Create Test Task
      </button>

      <hr />

      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id}>
            <strong>{task.title}</strong>
            <p>{task.description}</p>
          </div>
        ))
      )}
    </div>
  );
}