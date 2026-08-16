import { useMemo } from "react";

import { useLocalStorage } from "./useLocalStorage";


// =====================================================
// DEFAULT HABITS
// =====================================================

const DEFAULT_HABITS = [
  {
    id: "habit-1",
    name: "Prayer",
    frequency: "Daily",
    completed: false,
    streak: 0,
  },
  {
    id: "habit-2",
    name: "Exercise",
    frequency: "Daily",
    completed: false,
    streak: 0,
  },
  {
    id: "habit-3",
    name: "English Practice",
    frequency: "Daily",
    completed: false,
    streak: 0,
  },
  {
    id: "habit-4",
    name: "Reading",
    frequency: "Daily",
    completed: false,
    streak: 0,
  },
];


// =====================================================
// HOOK
// =====================================================

export function useHabits() {

  const [habits, setHabits] = useLocalStorage(
    "lifeGrowth_habits",
    DEFAULT_HABITS
  );


  // ===================================================
  // ADD HABIT
  // ===================================================

  const addHabit = (habitData) => {

    const newHabit = {
      id: `habit-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

      name: habitData.name || "New Habit",

      frequency:
        habitData.frequency || "Daily",

      completed:
        habitData.completed === true,

      todayCompleted:
        habitData.todayCompleted === true,

      streak:
        Number(habitData.streak) || 0,

      createdAt:
        new Date().toISOString(),
    };


    setHabits((currentHabits) => [

      ...currentHabits,

      newHabit,

    ]);

  };


  // ===================================================
  // UPDATE HABIT
  // ===================================================

  const updateHabit = (habitId, updates) => {

    setHabits((currentHabits) =>

      currentHabits.map((habit) =>

        habit.id === habitId

          ? {
              ...habit,
              ...updates,
            }

          : habit

      )

    );

  };


  // ===================================================
  // TOGGLE HABIT
  // ===================================================

  const toggleHabit = (habitId) => {

    setHabits((currentHabits) =>

      currentHabits.map((habit) => {

        if (habit.id !== habitId) {
          return habit;
        }


        const currentlyCompleted =
          habit.completed === true ||
          habit.todayCompleted === true;


        const newCompleted =
          !currentlyCompleted;


        return {
          ...habit,

          completed: newCompleted,

          todayCompleted: newCompleted,

          streak: newCompleted
            ? (Number(habit.streak) || 0) + 1
            : Math.max(
                (Number(habit.streak) || 0) - 1,
                0
              ),
        };

      })

    );

  };


  // ===================================================
  // DELETE HABIT
  // ===================================================

  const deleteHabit = (habitId) => {

    setHabits((currentHabits) =>

      currentHabits.filter(
        (habit) =>
          habit.id !== habitId
      )

    );

  };


  // ===================================================
  // COMPLETE HABIT
  // ===================================================

  const completeHabit = (habitId) => {

    setHabits((currentHabits) =>

      currentHabits.map((habit) => {

        if (habit.id !== habitId) {
          return habit;
        }

        if (
          habit.completed === true ||
          habit.todayCompleted === true
        ) {
          return habit;
        }

        return {
          ...habit,
          completed: true,
          todayCompleted: true,
          streak:
            (Number(habit.streak) || 0) + 1,
        };

      })

    );

  };


  // ===================================================
  // REOPEN HABIT
  // ===================================================

  const reopenHabit = (habitId) => {

    setHabits((currentHabits) =>

      currentHabits.map((habit) => {

        if (habit.id !== habitId) {
          return habit;
        }

        return {
          ...habit,
          completed: false,
          todayCompleted: false,
          streak: Math.max(
            (Number(habit.streak) || 0) - 1,
            0
          ),
        };

      })

    );

  };


  // ===================================================
  // RESET TODAY
  // ===================================================

  const resetHabitsToday = () => {

    setHabits((currentHabits) =>

      currentHabits.map((habit) => ({
        ...habit,
        completed: false,
        todayCompleted: false,
      }))

    );

  };


  // ===================================================
  // STATISTICS
  // ===================================================

  const statistics = useMemo(() => {

    const total = habits.length;

    const completed = habits.filter(
      (habit) =>
        habit.completed === true ||
        habit.todayCompleted === true
    ).length;

    const remaining =
      Math.max(total - completed, 0);

    const progress =
      total === 0
        ? 0
        : Math.round(
            (completed / total) * 100
          );

    return {
      total,
      completed,
      remaining,
      progress,
    };

  }, [habits]);


  // ===================================================
  // RETURN
  // ===================================================

  return {

    habits,

    setHabits,

    addHabit,

    updateHabit,

    deleteHabit,

    toggleHabit,

    completeHabit,

    reopenHabit,

    resetHabitsToday,

    statistics,

  };

}