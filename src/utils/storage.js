const HABITS_KEY = "lifeGrowth_habits";

const TASKS_KEY = "lifeGrowth_tasks";


// =========================
// HABITS
// =========================

export function getHabits() {
  try {
    const savedHabits =
      localStorage.getItem(HABITS_KEY);

    if (!savedHabits) {
      return [];
    }

    return JSON.parse(savedHabits);
  } catch (error) {
    console.error(
      "Could not load habits:",
      error
    );

    return [];
  }
}


export function saveHabits(habits) {
  try {
    localStorage.setItem(
      HABITS_KEY,
      JSON.stringify(habits)
    );
  } catch (error) {
    console.error(
      "Could not save habits:",
      error
    );
  }
}


// =========================
// TASKS
// =========================

export function getTasks() {
  try {
    const savedTasks =
      localStorage.getItem(TASKS_KEY);

    if (!savedTasks) {
      return [];
    }

    return JSON.parse(savedTasks);
  } catch (error) {
    console.error(
      "Could not load tasks:",
      error
    );

    return [];
  }
}


export function saveTasks(tasks) {
  try {
    localStorage.setItem(
      TASKS_KEY,
      JSON.stringify(tasks)
    );
  } catch (error) {
    console.error(
      "Could not save tasks:",
      error
    );
  }
}
// =========================
// GOALS
// =========================

const GOALS_KEY = "lifeGrowth_goals";

export function getGoals() {
  try {
    const savedGoals =
      localStorage.getItem(GOALS_KEY);

    if (!savedGoals) {
      return [];
    }

    return JSON.parse(savedGoals);
  } catch (error) {
    console.error(
      "Could not load goals:",
      error
    );

    return [];
  }
}

export function saveGoals(goals) {
  try {
    localStorage.setItem(
      GOALS_KEY,
      JSON.stringify(goals)
    );
  } catch (error) {
    console.error(
      "Could not save goals:",
      error
    );
  }
}