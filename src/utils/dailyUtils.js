// =========================================
// DAILY STATISTICS
// =========================================

export function getDailyStats(
  tasks = [],
  habits = []
) {

  // =========================================
  // SAFETY
  // =========================================

  const safeTasks =
    Array.isArray(tasks)
      ? tasks
      : [];

  const safeHabits =
    Array.isArray(habits)
      ? habits
      : [];


  // =========================================
  // TASK STATISTICS
  // =========================================

  const totalTasks =
    safeTasks.length;

  const completedTasks =
    safeTasks.filter(
      (task) =>
        task &&
        task.completed === true
    ).length;


  const pendingTasks =
    Math.max(
      0,
      totalTasks - completedTasks
    );


  // =========================================
  // HABIT STATISTICS
  // =========================================

  const totalHabits =
    safeHabits.length;

  const completedHabits =
    safeHabits.filter(
      (habit) =>
        habit &&
        habit.completed === true
    ).length;


  const pendingHabits =
    Math.max(
      0,
      totalHabits - completedHabits
    );


  // =========================================
  // COMBINED STATISTICS
  // =========================================

  const totalItems =
    totalTasks + totalHabits;


  const completedItems =
    completedTasks +
    completedHabits;


  const pendingItems =
    pendingTasks +
    pendingHabits;


  // =========================================
  // DAILY COMPLETION
  // =========================================

  const completion =
    totalItems === 0
      ? 0
      : Math.round(
          (completedItems / totalItems) * 100
        );


  // =========================================
  // RETURN
  // =========================================

  return {

    // Tasks
    totalTasks,
    completedTasks,
    pendingTasks,

    // Habits
    totalHabits,
    completedHabits,
    pendingHabits,

    // Combined
    totalItems,
    completedItems,
    pendingItems,

    // Overall daily completion
    completion,

  };
}