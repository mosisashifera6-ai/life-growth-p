import { useCallback, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { getGoalStats } from "../utils/goalUtils";

const STORAGE_KEY = "lifeGrowth_goals";

const DEFAULT_GOALS = [];

const CATEGORIES = [
  "Personal",
  "Career",
  "Education",
  "Health",
  "Finance",
  "Relationships",
];

/* =========================================================
   SAFE HELPERS
   ========================================================= */

function clampProgress(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, Math.round(number))
  );
}

function createId(prefix = "goal") {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function now() {
  return new Date().toISOString();
}

/* =========================================================
   CATEGORY
   ========================================================= */

function normalizeCategory(category) {
  return CATEGORIES.includes(category)
    ? category
    : "Personal";
}

/* =========================================================
   MILESTONE
   ========================================================= */

function normalizeMilestone(
  milestone = {},
  index = 0
) {
  return {
    id:
      milestone.id ??
      `milestone-${Date.now()}-${index}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

    title:
      typeof milestone.title === "string" &&
      milestone.title.trim()
        ? milestone.title.trim()
        : "Untitled Milestone",

    completed:
      milestone.completed === true,
  };
}

function normalizeMilestones(
  milestones
) {
  if (!Array.isArray(milestones)) {
    return [];
  }

  return milestones
    .filter(
      (milestone) =>
        milestone &&
        typeof milestone === "object"
    )
    .map(
      (milestone, index) =>
        normalizeMilestone(
          milestone,
          index
        )
    );
}

/* =========================================================
   MILESTONE PROGRESS
   ========================================================= */

function calculateMilestoneProgress(
  milestones
) {
  if (
    !Array.isArray(milestones) ||
    milestones.length === 0
  ) {
    return 0;
  }

  const completed =
    milestones.filter(
      (milestone) =>
        milestone.completed === true
    ).length;

  return clampProgress(
    (completed /
      milestones.length) *
      100
  );
}

/* =========================================================
   GOAL PROGRESS
   =========================================================

   RULE:

   No milestones
   → manual progress controls progress.

   Has milestones
   → milestones control progress.

   This makes ONE clear source of truth.
   ========================================================= */

function calculateGoalProgress(
  goal
) {
  const milestones =
    Array.isArray(goal?.milestones)
      ? goal.milestones
      : [];

  if (milestones.length > 0) {
    return calculateMilestoneProgress(
      milestones
    );
  }

  return clampProgress(
    goal?.progress
  );
}

/* =========================================================
   GOAL STATUS
   ========================================================= */

function calculateGoalStatus(
  progress
) {
  return clampProgress(progress) >= 100
    ? "Completed"
    : "Active";
}

/* =========================================================
   NORMALIZE GOAL
   =========================================================

   IMPORTANT:

   This function does NOT change updatedAt
   every time React renders.

   It only creates missing values.
   ========================================================= */

function normalizeGoal(
  goal = {}
) {
  const milestones =
    normalizeMilestones(
      goal.milestones
    );

  const progress =
    calculateGoalProgress({
      ...goal,
      milestones,
    });

  const createdAt =
    typeof goal.createdAt === "string" &&
    goal.createdAt
      ? goal.createdAt
      : now();

  const updatedAt =
    typeof goal.updatedAt === "string" &&
    goal.updatedAt
      ? goal.updatedAt
      : createdAt;

  return {
    ...goal,

    id:
      goal.id ??
      createId("goal"),

    title:
      typeof goal.title === "string" &&
      goal.title.trim()
        ? goal.title.trim()
        : "Untitled Goal",

    description:
      typeof goal.description ===
      "string"
        ? goal.description.trim()
        : "",

    category:
      normalizeCategory(
        goal.category
      ),

    deadline:
      typeof goal.deadline ===
      "string"
        ? goal.deadline
        : "",

    progress,

    status:
      calculateGoalStatus(
        progress
      ),

    milestones,

    createdAt,

    updatedAt,
  };
}

/* =========================================================
   NORMALIZE ALL GOALS
   ========================================================= */

function normalizeGoals(
  value
) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(
      (goal) =>
        goal &&
        typeof goal === "object"
    )
    .map(normalizeGoal);
}

/* =========================================================
   USE GOALS
   ========================================================= */

export function useGoals() {
  const [
    storedGoals,
    setGoals,
  ] = useLocalStorage(
    STORAGE_KEY,
    DEFAULT_GOALS
  );

  /* =======================================================
     NORMALIZED GOALS
     ======================================================= */

  const goals = useMemo(
    () =>
      normalizeGoals(
        storedGoals
      ),
    [storedGoals]
  );

  /* =======================================================
     ADD GOAL
     ======================================================= */

  const addGoal = useCallback(
    (goalData = {}) => {
      const timestamp = now();

      const newGoal =
        normalizeGoal({
          ...goalData,

          id: createId("goal"),

          progress:
            goalData.progress ?? 0,

          milestones:
            Array.isArray(
              goalData.milestones
            )
              ? goalData.milestones
              : [],

          createdAt:
            timestamp,

          updatedAt:
            timestamp,
        });

      setGoals(
        (currentGoals) => {
          const safeCurrent =
            Array.isArray(
              currentGoals
            )
              ? currentGoals
              : [];

          return [
            ...safeCurrent,
            newGoal,
          ];
        }
      );

      return newGoal;
    },
    [setGoals]
  );

  /* =======================================================
     UPDATE GOAL
     ======================================================= */

  const updateGoal = useCallback(
    (
      id,
      updates = {}
    ) => {
      if (
        id === null ||
        id === undefined
      ) {
        return;
      }

      setGoals(
        (currentGoals) => {
          const safeCurrent =
            Array.isArray(
              currentGoals
            )
              ? currentGoals
              : [];

          return safeCurrent.map(
            (goal) => {
              if (
                goal.id !== id
              ) {
                return goal;
              }

              const updatedGoal =
                normalizeGoal({
                  ...goal,
                  ...updates,

                  id: goal.id,

                  updatedAt:
                    now(),
                });

              return updatedGoal;
            }
          );
        }
      );
    },
    [setGoals]
  );

  /* =======================================================
     UPDATE GOAL PROGRESS
     ======================================================= */

  const updateGoalProgress =
    useCallback(
      (
        id,
        progress
      ) => {
        const safeProgress =
          clampProgress(
            progress
          );

        setGoals(
          (currentGoals) => {
            const safeCurrent =
              Array.isArray(
                currentGoals
              )
                ? currentGoals
                : [];

            return safeCurrent.map(
              (goal) => {
                if (
                  goal.id !== id
                ) {
                  return goal;
                }

                /*
                 * If milestones exist,
                 * manual progress must NOT
                 * override milestone progress.
                 */
                if (
                  Array.isArray(
                    goal.milestones
                  ) &&
                  goal.milestones
                    .length > 0
                ) {
                  return goal;
                }

                return normalizeGoal({
                  ...goal,

                  progress:
                    safeProgress,

                  updatedAt:
                    now(),
                });
              }
            );
          }
        );
      },
      [setGoals]
    );

  /* =======================================================
     DELETE GOAL
     ======================================================= */

  const deleteGoal = useCallback(
    (id) => {
      if (
        id === null ||
        id === undefined
      ) {
        return;
      }

      setGoals(
        (currentGoals) => {
          const safeCurrent =
            Array.isArray(
              currentGoals
            )
              ? currentGoals
              : [];

          return safeCurrent.filter(
            (goal) =>
              goal.id !== id
          );
        }
      );
    },
    [setGoals]
  );

  /* =======================================================
     COMPLETE GOAL
     ======================================================= */

  const completeGoal =
    useCallback(
      (id) => {
        setGoals(
          (currentGoals) => {
            const safeCurrent =
              Array.isArray(
                currentGoals
              )
                ? currentGoals
                : [];

            return safeCurrent.map(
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
                        (
                          milestone
                        ) => ({
                          ...milestone,
                          completed:
                            true,
                        })
                      )
                    : [];

                /*
                 * With milestones:
                 * all become completed.
                 *
                 * Without milestones:
                 * progress becomes 100.
                 */

                return normalizeGoal({
                  ...goal,

                  progress: 100,

                  milestones,

                  status:
                    "Completed",

                  updatedAt:
                    now(),
                });
              }
            );
          }
        );
      },
      [setGoals]
    );

  /* =======================================================
     REOPEN GOAL
     ======================================================= */

  const reopenGoal =
    useCallback(
      (id) => {
        setGoals(
          (currentGoals) => {
            const safeCurrent =
              Array.isArray(
                currentGoals
              )
                ? currentGoals
                : [];

            return safeCurrent.map(
              (goal) => {
                if (
                  goal.id !== id
                ) {
                  return goal;
                }

                const hasMilestones =
                  Array.isArray(
                    goal.milestones
                  ) &&
                  goal.milestones
                    .length > 0;

                /*
                 * If milestones exist,
                 * reopen by making them
                 * incomplete.
                 *
                 * Otherwise progress = 0.
                 */

                const milestones =
                  hasMilestones
                    ? goal.milestones.map(
                        (
                          milestone
                        ) => ({
                          ...milestone,
                          completed:
                            false,
                        })
                      )
                    : [];

                return normalizeGoal({
                  ...goal,

                  milestones,

                  progress: 0,

                  status:
                    "Active",

                  updatedAt:
                    now(),
                });
              }
            );
          }
        );
      },
      [setGoals]
    );

  /* =======================================================
     ADD MILESTONE
     ======================================================= */

  const addMilestone =
    useCallback(
      (
        goalId,
        title
      ) => {
        const cleanTitle =
          typeof title ===
          "string"
            ? title.trim()
            : "";

        if (!cleanTitle) {
          return false;
        }

        setGoals(
          (currentGoals) => {
            const safeCurrent =
              Array.isArray(
                currentGoals
              )
                ? currentGoals
                : [];

            return safeCurrent.map(
              (goal) => {
                if (
                  goal.id !==
                  goalId
                ) {
                  return goal;
                }

                const milestones =
                  Array.isArray(
                    goal.milestones
                  )
                    ? goal.milestones
                    : [];

                const newMilestone =
                  {
                    id: createId(
                      "milestone"
                    ),

                    title:
                      cleanTitle,

                    completed:
                      false,
                  };

                return normalizeGoal({
                  ...goal,

                  milestones: [
                    ...milestones,
                    newMilestone,
                  ],

                  updatedAt:
                    now(),
                });
              }
            );
          }
        );

        return true;
      },
      [setGoals]
    );

  /* =======================================================
     TOGGLE MILESTONE
     ======================================================= */

  const toggleMilestone =
    useCallback(
      (
        goalId,
        milestoneId
      ) => {
        setGoals(
          (currentGoals) => {
            const safeCurrent =
              Array.isArray(
                currentGoals
              )
                ? currentGoals
                : [];

            return safeCurrent.map(
              (goal) => {
                if (
                  goal.id !==
                  goalId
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
                    (
                      milestone
                    ) => {
                      if (
                        milestone.id !==
                        milestoneId
                      ) {
                        return milestone;
                      }

                      return {
                        ...milestone,

                        completed:
                          milestone.completed !==
                          true,
                      };
                    }
                  );

                return normalizeGoal({
                  ...goal,

                  milestones:
                    updatedMilestones,

                  updatedAt:
                    now(),
                });
              }
            );
          }
        );
      },
      [setGoals]
    );

  /* =======================================================
     DELETE MILESTONE
     ======================================================= */

  const deleteMilestone =
    useCallback(
      (
        goalId,
        milestoneId
      ) => {
        setGoals(
          (currentGoals) => {
            const safeCurrent =
              Array.isArray(
                currentGoals
              )
                ? currentGoals
                : [];

            return safeCurrent.map(
              (goal) => {
                if (
                  goal.id !==
                  goalId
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
                    (
                      milestone
                    ) =>
                      milestone.id !==
                      milestoneId
                  );

                /*
                 * IMPORTANT:
                 *
                 * If the LAST milestone is
                 * deleted, manual progress
                 * should reset to 0.
                 *
                 * Otherwise old milestone
                 * progress could remain as
                 * manual progress.
                 */

                const nextProgress =
                  updatedMilestones.length ===
                  0
                    ? 0
                    : calculateMilestoneProgress(
                        updatedMilestones
                      );

                return normalizeGoal({
                  ...goal,

                  milestones:
                    updatedMilestones,

                  progress:
                    nextProgress,

                  updatedAt:
                    now(),
                });
              }
            );
          }
        );
      },
      [setGoals]
    );

  /* =======================================================
     STATISTICS
     ======================================================= */

  const stats = useMemo(
    () =>
      getGoalStats(goals),
    [goals]
  );

  /* =======================================================
     RETURN
     ======================================================= */

  return {
    goals,

    setGoals,

    addGoal,
    updateGoal,
    deleteGoal,

    updateGoalProgress,

    completeGoal,
    reopenGoal,

    addMilestone,
    toggleMilestone,
    deleteMilestone,

    ...stats,
  };
}