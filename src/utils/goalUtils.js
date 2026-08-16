// =========================================
// GOAL STATISTICS
// =========================================

export function getGoalStats(goals = []) {

  const total = goals.length;

  const completed = goals.filter(
    (goal) =>
      goal.status === "Completed" ||
      Number(goal.progress) >= 100
  ).length;

  const active = goals.filter(
    (goal) =>
      goal.status !== "Completed" &&
      Number(goal.progress) < 100
  ).length;

  const averageProgress =
    total === 0
      ? 0
      : Math.round(
          goals.reduce(
            (sum, goal) =>
              sum +
              Math.min(
                100,
                Math.max(
                  0,
                  Number(goal.progress) || 0
                )
              ),
            0
          ) / total
        );

  return {
    total,
    completed,
    active,
    averageProgress,
  };
}


// =========================================
// MILESTONE PROGRESS
// =========================================

export function getMilestoneProgress(
  milestones = []
) {

  if (milestones.length === 0) {
    return 0;
  }

  const completedMilestones =
    milestones.filter(
      (milestone) =>
        milestone.completed
    ).length;

  return Math.round(
    (completedMilestones /
      milestones.length) *
      100
  );
}