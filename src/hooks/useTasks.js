import { useLocalStorage } from "./useLocalStorage";


// =========================================
// DEFAULT TASKS
// =========================================

const DEFAULT_TASKS = [
  {
    id: 1,
    title: "Study Cybersecurity",
    completed: false,
  },

  {
    id: 2,
    title: "Work on LIFE GROWTH",
    completed: false,
  },

  {
    id: 3,
    title: "Read for 30 minutes",
    completed: false,
  },
];


// =========================================
// USE TASKS HOOK
// =========================================

export function useTasks() {

  const [tasks, setTasks] = useLocalStorage(
    "lifeGrowth_tasks",
    DEFAULT_TASKS
  );


  // =========================================
  // ADD TASK
  // =========================================

  const addTask = (title) => {

    const cleanTitle =
      typeof title === "string"
        ? title.trim()
        : "";


    if (!cleanTitle) {
      return false;
    }


    const newTask = {

      id: Date.now(),

      title: cleanTitle,

      completed: false,

      createdAt:
        new Date().toISOString(),

    };


    setTasks((currentTasks) => [

      ...currentTasks,

      newTask,

    ]);


    return true;
  };


  // =========================================
  // UPDATE TASK
  // =========================================

  const updateTask = (id, updates = {}) => {

    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === id

          ? {
              ...task,
              ...updates,
            }

          : task

      )

    );

  };


  // =========================================
  // TOGGLE TASK
  // =========================================

  const toggleTask = (id) => {

    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === id

          ? {
              ...task,
              completed: !task.completed,
            }

          : task

      )

    );

  };


  // =========================================
  // DELETE TASK
  // =========================================

  const deleteTask = (id) => {

    setTasks((currentTasks) =>

      currentTasks.filter(
        (task) => task.id !== id
      )

    );

  };


  // =========================================
  // COMPLETE TASK
  // =========================================

  const completeTask = (id) => {

    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === id

          ? {
              ...task,
              completed: true,
            }

          : task

      )

    );

  };


  // =========================================
  // REOPEN TASK
  // =========================================

  const reopenTask = (id) => {

    setTasks((currentTasks) =>

      currentTasks.map((task) =>

        task.id === id

          ? {
              ...task,
              completed: false,
            }

          : task

      )

    );

  };


  // =========================================
  // CLEAR COMPLETED TASKS
  // =========================================

  const clearCompletedTasks = () => {

    setTasks((currentTasks) =>

      currentTasks.filter(
        (task) => !task.completed
      )

    );

  };


  // =========================================
  // STATISTICS
  // =========================================

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const remainingTasks =
    totalTasks - completedTasks;


  // =========================================
  // RETURN
  // =========================================

  return {

    tasks,

    setTasks,

    addTask,

    updateTask,

    toggleTask,

    deleteTask,

    completeTask,

    reopenTask,

    clearCompletedTasks,

    totalTasks,

    completedTasks,

    remainingTasks,

  };
}