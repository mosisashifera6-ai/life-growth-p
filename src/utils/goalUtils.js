// =========================================================
// GOAL STATISTICS
// SINGLE SOURCE OF TRUTH
// =========================================================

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

// =========================================================
// GET EFFECTIVE GOAL PROGRESS
// =========================================================

export function getGoalProgress(goal) {
  if (!goal || typeof goal !== "object") {
    return 0;
  }

  const milestones = Array.isArray(
    goal.milestones
  )
    ? goal.milestones
    : [];

  /*
   * If milestones exist,
   * milestone completion is the source of truth.
   */
  if (milestones.length > 0) {
    const completedMilestones =
      milestones.filter(
        (milestone) =>
          milestone &&
          milestone.completed === true
      ).length;

    return clampProgress(
      (completedMilestones /
        milestones.length) *
        100
    );
  }

  /*
   * If there are no milestones,
   * use manual progress.
   */
  return clampProgress(
    goal.progress
  );
}

// =========================================================
// GET GOAL STATUS
// =========================================================

export function getGoalStatus(goal) {
  const progress =
    getGoalProgress(goal);

  return progress >= 100
    ? "Completed"
    : "Active";
}

// =========================================================
// GET MILESTONE STATS
// =========================================================

export function getMilestoneStats(
  goal
) {
  const milestones =
    Array.isArray(
      goal?.milestones
    )
      ? goal.milestones
      : [];

  const total =
    milestones.length;

  const completed =
    milestones.filter(
      (milestone) =>
        milestone &&
        milestone.completed === true
    ).length;

  const progress =
    total > 0
      ? clampProgress(
          (completed / total) * 100
        )
      : clampProgress(
          goal?.progress
        );

  return {
    total,
    completed,
    remaining: Math.max(
      0,
      total - completed
    ),
    progress,
  };
}

// =========================================================
// GET GOAL STATS
// =========================================================

export function getGoalStats(
  goals = []
) {
  const safeGoals =
    Array.isArray(goals)
      ? goals.filter(
          (goal) =>
            goal &&
            typeof goal === "object"
        )
      : [];

  const total =
    safeGoals.length;

  const completed =
    safeGoals.filter(
      (goal) =>
        getGoalStatus(goal) ===
        "Completed"
    ).length;

  const active =
    Math.max(
      0,
      total - completed
    );

  const totalProgress =
    safeGoals.reduce(
      (sum, goal) =>
        sum +
        getGoalProgress(goal),
      0
    );

  const average =
    total > 0
      ? clampProgress(
          totalProgress / total
        )
      : 0;

  return {
    total,
    active,
    completed,
    average,
  };
}