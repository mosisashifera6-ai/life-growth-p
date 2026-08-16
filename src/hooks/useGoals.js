import { useLocalStorage } from "./useLocalStorage";
import { getGoalStats } from "../utils/goalUtils";

// =========================================
// DEFAULT GOALS
// =========================================

const DEFAULT_GOALS = [];


// =========================================
// HELPERS
// =========================================

function normalizeProgress(value) {
  return Math.min(
    100,
    Math.max(
      0,
      Number(value) || 0
    )
  );
}


// =========================================
// MILESTONE PROGRESS
// =========================================

function calculateMilestoneProgress(
  milestones = []
) {
  if (
    !Array.isArray(milestones) ||
    milestones.length === 0
  ) {
    return 0;
  }

  const completedMilestones =
    milestones.filter(
      (milestone) =>
        milestone.completed === true
    ).length;

  return Math.round(
    (completedMilestones /
      milestones.length) *
      100
  );
}


// =========================================
// NORMALIZE MILESTONE
// =========================================

function normalizeMilestone(
  milestone = {},
  index = 0
) {
  return {
    id:
      milestone.id ??
      `${Date.now()}-${index}`,

    title:
      milestone.title?.trim() ||
      "Untitled Milestone",

    completed:
      Boolean(
        milestone.completed
      ),
  };
}


// =========================================
// NORMALIZE GOAL
// =========================================

function normalizeGoal(
  goal = {}
) {

  // ---------------------------------------
  // MILESTONES
  // ---------------------------------------

  const milestones =
    Array.isArray(goal.milestones)
      ? goal.milestones.map(
          (milestone, index) =>
            normalizeMilestone(
              milestone,
              index
            )
        )
      : [];


  // ---------------------------------------
  // MANUAL PROGRESS
  // ---------------------------------------

  const manualProgress =
    normalizeProgress(
      goal.progress
    );


  // ---------------------------------------
  // FINAL PROGRESS
  // ---------------------------------------

  /*
    If the goal has milestones,
    progress comes from milestones.

    If there are no milestones,
    progress comes from the slider.
  */

  const progress =
    milestones.length > 0
      ? calculateMilestoneProgress(
          milestones
        )
      : manualProgress;


  // ---------------------------------------
  // FINAL GOAL
  // ---------------------------------------

  return {

    ...goal,

    id:
      goal.id ??
      Date.now(),

    title:
      goal.title?.trim() ||
      "Untitled Goal",

    description:
      goal.description?.trim() ||
      "",

    category:
      goal.category ||
      "Personal",

    progress,

    status:
      progress >= 100
        ? "Completed"
        : "In Progress",

    deadline:
      goal.deadline ||
      "",

    milestones,

    createdAt:
      goal.createdAt ||
      new Date().toISOString(),

  };
}


// =========================================
// USE GOALS HOOK
// =========================================

export function useGoals() {

  const [
    goals,
    setGoals,
  ] = useLocalStorage(
    "lifeGrowth_goals",
    DEFAULT_GOALS
  );


  // =========================================
  // NORMALIZED GOALS
  // =========================================

  const normalizedGoals =
    Array.isArray(goals)
      ? goals.map(normalizeGoal)
      : [];


  // =========================================
  // ADD GOAL
  // =========================================

  const addGoal = (
    goalData = {}
  ) => {

    const newGoal =
      normalizeGoal({

        ...goalData,

        id:
          Date.now(),

        progress:
          goalData.progress ?? 0,

        status:
          "In Progress",

        milestones:
          Array.isArray(
            goalData.milestones
          )
            ? goalData.milestones
            : [],

        createdAt:
          new Date().toISOString(),

      });


    setGoals(
      (currentGoals) => [

        ...currentGoals,

        newGoal,

      ]
    );


    return newGoal;
  };


  // =========================================
  // UPDATE GOAL
  // =========================================

  const updateGoal = (
    id,
    updates = {}
  ) => {

    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== id
            ) {
              return goal;
            }


            return normalizeGoal({

              ...goal,

              ...updates,

            });

          }
        )
    );
  };


  // =========================================
  // UPDATE GOAL PROGRESS
  // =========================================

  const updateGoalProgress = (
    id,
    progress
  ) => {

    const safeProgress =
      normalizeProgress(
        progress
      );


    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== id
            ) {
              return goal;
            }


            /*
              If milestones exist,
              milestone progress controls
              the goal progress.

              Therefore manual slider
              should only control goals
              without milestones.
            */

            if (
              Array.isArray(
                goal.milestones
              ) &&
              goal.milestones.length > 0
            ) {
              return goal;
            }


            return normalizeGoal({

              ...goal,

              progress:
                safeProgress,

            });

          }
        )
    );
  };


  // =========================================
  // DELETE GOAL
  // =========================================

  const deleteGoal = (
    id
  ) => {

    setGoals(
      (currentGoals) =>

        currentGoals.filter(
          (goal) =>
            goal.id !== id
        )
    );
  };


  // =========================================
  // COMPLETE GOAL
  // =========================================

  const completeGoal = (
    id
  ) => {

    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== id
            ) {
              return goal;
            }


            const milestones =
              Array.isArray(
                goal.milestones
              )
                ? goal.milestones.map(
                    (milestone) => ({

                      ...milestone,

                      completed:
                        true,

                    })
                  )
                : [];


            return normalizeGoal({

              ...goal,

              progress:
                100,

              status:
                "Completed",

              milestones,

            });

          }
        )
    );
  };


  // =========================================
  // REOPEN GOAL
  // =========================================

  const reopenGoal = (
    id
  ) => {

    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== id
            ) {
              return goal;
            }


            const milestones =
              Array.isArray(
                goal.milestones
              )
                ? goal.milestones.map(
                    (milestone) => ({

                      ...milestone,

                      completed:
                        false,

                    })
                  )
                : [];


            return normalizeGoal({

              ...goal,

              progress:
                milestones.length > 0
                  ? 0
                  : 0,

              status:
                "In Progress",

              milestones,

            });

          }
        )
    );
  };


  // =========================================
  // ADD MILESTONE
  // =========================================

  const addMilestone = (
    goalId,
    title
  ) => {

    if (
      !title?.trim()
    ) {
      return false;
    }


    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== goalId
            ) {
              return goal;
            }


            const milestones =
              Array.isArray(
                goal.milestones
              )
                ? goal.milestones
                : [];


            const newMilestone = {

              id:
                Date.now(),

              title:
                title.trim(),

              completed:
                false,

            };


            const updatedMilestones = [

              ...milestones,

              newMilestone,

            ];


            return normalizeGoal({

              ...goal,

              milestones:
                updatedMilestones,

            });

          }
        )
    );


    return true;
  };


  // =========================================
  // TOGGLE MILESTONE
  // =========================================

  const toggleMilestone = (
    goalId,
    milestoneId
  ) => {

    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== goalId
            ) {
              return goal;
            }


            const milestones =
              Array.isArray(
                goal.milestones
              )
                ? goal.milestones
                : [];


            const updatedMilestones =
              milestones.map(
                (milestone) => {

                  if (
                    milestone.id !==
                    milestoneId
                  ) {
                    return milestone;
                  }


                  return {

                    ...milestone,

                    completed:
                      !milestone.completed,

                  };

                }
              );


            /*
              normalizeGoal()
              automatically recalculates
              progress from milestones.
            */

            return normalizeGoal({

              ...goal,

              milestones:
                updatedMilestones,

            });

          }
        )
    );
  };


  // =========================================
  // DELETE MILESTONE
  // =========================================

  const deleteMilestone = (
    goalId,
    milestoneId
  ) => {

    setGoals(
      (currentGoals) =>

        currentGoals.map(
          (goal) => {

            if (
              goal.id !== goalId
            ) {
              return goal;
            }


            const milestones =
              Array.isArray(
                goal.milestones
              )
                ? goal.milestones
                : [];


            const updatedMilestones =
              milestones.filter(
                (milestone) =>
                  milestone.id !==
                  milestoneId
              );


            return normalizeGoal({

              ...goal,

              milestones:
                updatedMilestones,

            });

          }
        )
    );
  };


  // =========================================
  // GOAL STATISTICS
  // =========================================

  const stats =
    getGoalStats(
      normalizedGoals
    );


  // =========================================
  // RETURN
  // =========================================

  return {

    // GOALS
    goals:
      normalizedGoals,

    setGoals,

    // GOAL CRUD
    addGoal,

    updateGoal,

    deleteGoal,

    // PROGRESS
    updateGoalProgress,

    // STATUS
    completeGoal,

    reopenGoal,

    // MILESTONES
    addMilestone,

    toggleMilestone,

    deleteMilestone,

    // STATISTICS
    ...stats,

  };
}