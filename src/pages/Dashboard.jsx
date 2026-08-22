import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useGoals } from "../hooks/useGoals";
import { useLanguage } from "../context/LanguageContext";

import "./Dashboard.css";

/* =========================================================
   STORAGE
   ========================================================= */

const DAILY_PLANNER_STORAGE_KEY =
  "lifeGrowth_dailyPlanner";

/* =========================================================
   ETHIOPIAN CALENDAR
   ========================================================= */

const MONTH_LENGTHS = [
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  5,
];

const ETHIOPIAN_NEW_YEAR_2018 = new Date(
  2025,
  8,
  11
);

/* =========================================================
   SAFE HELPERS
   ========================================================= */

function safeString(value, fallback = "") {
  if (typeof value === "string") {
    return value;
  }

  if (value === null || value === undefined) {
    return fallback;
  }

  return String(value);
}

function safeNumber(value, fallback = 0) {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

function clampProgress(value) {
  const number = safeNumber(value);

  return Math.min(
    100,
    Math.max(
      0,
      Math.round(number)
    )
  );
}

/* =========================================================
   ETHIOPIAN DAY NUMBER
   ========================================================= */

function getEthiopianDayNumber(
  date = new Date()
) {
  const current = new Date(date);

  current.setHours(
    0,
    0,
    0,
    0
  );

  const newYear = new Date(
    ETHIOPIAN_NEW_YEAR_2018
  );

  newYear.setHours(
    0,
    0,
    0,
    0
  );

  const difference = Math.floor(
    (
      current.getTime() -
      newYear.getTime()
    ) /
      (1000 * 60 * 60 * 24)
  );

  const dayNumber =
    difference + 1;

  return Math.min(
    Math.max(
      dayNumber,
      1
    ),
    365
  );
}

/* =========================================================
   GET ETHIOPIAN DATE INFORMATION
   ========================================================= */

function getEthiopianDateInfo(
  dayNumber
) {
  let remaining =
    Math.max(
      1,
      Math.min(
        safeNumber(dayNumber, 1),
        365
      )
    );

  let monthIndex = 0;

  for (
    let index = 0;
    index < MONTH_LENGTHS.length;
    index++
  ) {
    if (
      remaining <=
      MONTH_LENGTHS[index]
    ) {
      monthIndex = index;

      break;
    }

    remaining -=
      MONTH_LENGTHS[index];
  }

  return {
    monthIndex,
    day: remaining,
  };
}

/* =========================================================
   STORAGE READER
   ========================================================= */

function readPlannerStorage() {
  try {
    const stored =
      localStorage.getItem(
        DAILY_PLANNER_STORAGE_KEY
      );

    if (!stored) {
      return {};
    }

    const parsed =
      JSON.parse(stored);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return {};
    }

    return parsed;
  } catch (error) {
    console.error(
      "Failed to read Daily Planner data:",
      error
    );

    return {};
  }
}

/* =========================================================
   NORMALIZE PLANNER DAY
   ========================================================= */

function normalizePlannerDay(day) {
  if (
    !day ||
    typeof day !== "object"
  ) {
    return {
      plans: [],
      tasks: [],
      habits: [],
    };
  }

  return {
    ...day,

    plans: Array.isArray(
      day.plans
    )
      ? day.plans.filter(
          (plan) =>
            plan &&
            typeof plan === "object"
        )
      : [],

    tasks: Array.isArray(
      day.tasks
    )
      ? day.tasks
      : [],

    habits: Array.isArray(
      day.habits
    )
      ? day.habits
      : [],
  };
}

/* =========================================================
   TODAY PLANNER DATA
   ========================================================= */

function getTodayPlannerData(
  plannerData
) {
  const todayNumber =
    getEthiopianDayNumber();

  const rawDay =
    plannerData?.[todayNumber];

  const day =
    normalizePlannerDay(
      rawDay
    );

  const plans =
    Array.isArray(day.plans)
      ? day.plans
      : [];

  /* -------------------------------------------------------
     TASKS
     ------------------------------------------------------- */

  const tasks =
    plans.flatMap(
      (plan) => {
        if (
          !Array.isArray(
            plan?.tasks
          )
        ) {
          return [];
        }

        return plan.tasks
          .filter(
            (task) =>
              task &&
              typeof task === "object"
          )
          .map(
            (task) => ({
              ...task,
              planId:
                plan.id ?? null,
              planTitle:
                safeString(
                  plan.title,
                  "Untitled Plan"
                ),
            })
          );
      }
    );

  /* -------------------------------------------------------
     HABITS
     ------------------------------------------------------- */

  const habits =
    plans.flatMap(
      (plan) => {
        if (
          !Array.isArray(
            plan?.habits
          )
        ) {
          return [];
        }

        return plan.habits
          .filter(
            (habit) =>
              habit &&
              typeof habit === "object"
          )
          .map(
            (habit) => ({
              ...habit,
              planId:
                plan.id ?? null,
              planTitle:
                safeString(
                  plan.title,
                  "Untitled Plan"
                ),
            })
          );
      }
    );

  return {
    dayNumber: todayNumber,
    ...getEthiopianDateInfo(
      todayNumber
    ),
    plans,
    tasks,
    habits,
  };
}

/* =========================================================
   COMPLETION HELPERS
   ========================================================= */

function isTaskCompleted(task) {
  return (
    task?.completed === true ||
    task?.completed === "true" ||
    task?.status === "Completed" ||
    task?.status === "completed"
  );
}

function isHabitCompleted(habit) {
  return (
    habit?.completed === true ||
    habit?.completed === "true" ||
    habit?.todayCompleted === true ||
    habit?.completedToday === true ||
    habit?.isCompletedToday === true ||
    habit?.status === "Completed" ||
    habit?.status === "completed"
  );
}

/* =========================================================
   MILESTONE HELPERS
   ========================================================= */

function normalizeMilestones(
  milestones
) {
  if (!Array.isArray(milestones)) {
    return [];
  }

  return milestones.filter(
    (milestone) =>
      milestone &&
      typeof milestone === "object"
  );
}

function getMilestoneProgress(
  goal
) {
  const milestones =
    normalizeMilestones(
      goal?.milestones
    );

  if (
    milestones.length === 0
  ) {
    return clampProgress(
      goal?.progress
    );
  }

  const completed =
    milestones.filter(
      (milestone) =>
        milestone?.completed === true
    ).length;

  return clampProgress(
    (
      completed /
      milestones.length
    ) *
      100
  );
}

/* =========================================================
   GOAL COMPLETION
   ========================================================= */

function isGoalCompleted(goal) {
  return (
    safeString(
      goal?.status
    ).toLowerCase() ===
      "completed" ||
    getMilestoneProgress(
      goal
    ) >= 100
  );
}

/* =========================================================
   GOAL NORMALIZATION
   ========================================================= */

function normalizeGoals(
  goals
) {
  if (!Array.isArray(goals)) {
    return [];
  }

  return goals.filter(
    (goal) =>
      goal &&
      typeof goal === "object"
  );
}

/* =========================================================
   DASHBOARD
   ========================================================= */

function Dashboard() {
  const { t } =
    useLanguage();

  const {
    goals,
  } = useGoals();

  /* =======================================================
     PLANNER STATE
     ======================================================= */

  const [
    plannerData,
    setPlannerData,
  ] = useState(
    () =>
      readPlannerStorage()
  );

  /* =======================================================
     REFRESH PLANNER
     ======================================================= */

  useEffect(() => {
    const refreshPlannerData =
      () => {
        setPlannerData(
          readPlannerStorage()
        );
      };

    window.addEventListener(
      "storage",
      refreshPlannerData
    );

    window.addEventListener(
      "focus",
      refreshPlannerData
    );

    const interval =
      setInterval(
        refreshPlannerData,
        500
      );

    return () => {
      window.removeEventListener(
        "storage",
        refreshPlannerData
      );

      window.removeEventListener(
        "focus",
        refreshPlannerData
      );

      clearInterval(
        interval
      );
    };
  }, []);

  /* =======================================================
     NORMALIZED GOALS
     ======================================================= */

  const normalizedGoals =
    useMemo(
      () =>
        normalizeGoals(
          goals
        ),
      [goals]
    );

  /* =======================================================
     TODAY PLANNER
     ======================================================= */

  const todayPlanner =
    useMemo(
      () =>
        getTodayPlannerData(
          plannerData
        ),
      [plannerData]
    );

  /* =======================================================
     TASKS
     ======================================================= */

  const normalizedTasks =
    useMemo(
      () =>
        Array.isArray(
          todayPlanner.tasks
        )
          ? todayPlanner.tasks
          : [],
      [todayPlanner]
    );

  /* =======================================================
     HABITS
     ======================================================= */

  const normalizedHabits =
    useMemo(
      () =>
        Array.isArray(
          todayPlanner.habits
        )
          ? todayPlanner.habits
          : [],
      [todayPlanner]
    );

  /* =======================================================
     GOAL STATISTICS
     ======================================================= */

  const goalStats =
    useMemo(() => {
      const total =
        normalizedGoals.length;

      const completed =
        normalizedGoals.filter(
          isGoalCompleted
        ).length;

      const active =
        Math.max(
          total -
            completed,
          0
        );

      const progressTotal =
        normalizedGoals.reduce(
          (
            sum,
            goal
          ) =>
            sum +
            getMilestoneProgress(
              goal
            ),
          0
        );

      const progress =
        total > 0
          ? clampProgress(
              progressTotal /
                total
            )
          : 0;

      return {
        total,
        completed,
        active,
        progress,
      };
    }, [
      normalizedGoals,
    ]);

  /* =======================================================
     TASK STATISTICS
     ======================================================= */

  const taskStats =
    useMemo(() => {
      const total =
        normalizedTasks.length;

      const completed =
        normalizedTasks.filter(
          isTaskCompleted
        ).length;

      const remaining =
        Math.max(
          total -
            completed,
          0
        );

      const progress =
        total > 0
          ? clampProgress(
              (
                completed /
                total
              ) *
                100
            )
          : 0;

      return {
        total,
        completed,
        remaining,
        progress,
      };
    }, [
      normalizedTasks,
    ]);

  /* =======================================================
     HABIT STATISTICS
     ======================================================= */

  const habitStats =
    useMemo(() => {
      const total =
        normalizedHabits.length;

      const completed =
        normalizedHabits.filter(
          isHabitCompleted
        ).length;

      const remaining =
        Math.max(
          total -
            completed,
          0
        );

      const progress =
        total > 0
          ? clampProgress(
              (
                completed /
                total
              ) *
                100
            )
          : 0;

      return {
        total,
        completed,
        remaining,
        progress,
      };
    }, [
      normalizedHabits,
    ]);

  /* =======================================================
     DAILY EXECUTION
     ======================================================= */

  const dailyExecutionStats =
    useMemo(() => {
      const total =
        taskStats.total +
        habitStats.total;

      const completed =
        taskStats.completed +
        habitStats.completed;

      const remaining =
        Math.max(
          total -
            completed,
          0
        );

      const progress =
        total > 0
          ? clampProgress(
              (
                completed /
                total
              ) *
                100
            )
          : 0;

      return {
        total,
        completed,
        remaining,
        progress,
      };
    }, [
      taskStats,
      habitStats,
    ]);

  /* =======================================================
     LIFE GROWTH SCORE
     ======================================================= */

  const lifeGrowthScore =
    useMemo(() => {
      const dimensions = [];

      if (
        goalStats.total >
        0
      ) {
        dimensions.push(
          goalStats.progress
        );
      }

      if (
        taskStats.total >
        0
      ) {
        dimensions.push(
          taskStats.progress
        );
      }

      if (
        habitStats.total >
        0
      ) {
        dimensions.push(
          habitStats.progress
        );
      }

      if (
        dimensions.length ===
        0
      ) {
        return 0;
      }

      const average =
        dimensions.reduce(
          (
            sum,
            value
          ) =>
            sum + value,
          0
        ) /
        dimensions.length;

      return clampProgress(
        average
      );
    }, [
      goalStats,
      taskStats,
      habitStats,
    ]);

  /* =======================================================
     SCORE MESSAGE
     ======================================================= */

  const scoreMessage =
    useMemo(() => {
      if (
        lifeGrowthScore >=
        85
      ) {
        return t(
          "dashboard.messages.excellent"
        );
      }

      if (
        lifeGrowthScore >=
        65
      ) {
        return t(
          "dashboard.messages.strong"
        );
      }

      if (
        lifeGrowthScore >=
        40
      ) {
        return t(
          "dashboard.messages.progress"
        );
      }

      if (
        lifeGrowthScore > 0
      ) {
        return t(
          "dashboard.messages.keepGoing"
        );
      }

      return t(
        "dashboard.messages.start"
      );
    }, [
      lifeGrowthScore,
      t,
    ]);

  /* =======================================================
     SCORE STATUS
     ======================================================= */

  const scoreStatus =
    useMemo(() => {
      if (
        lifeGrowthScore >=
        80
      ) {
        return "excellent";
      }

      if (
        lifeGrowthScore >=
        60
      ) {
        return "strong";
      }

      if (
        lifeGrowthScore >=
        30
      ) {
        return "building";
      }

      return "start";
    }, [
      lifeGrowthScore,
    ]);

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="dashboard-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <header className="dashboard-header">

        <div>

          <div className="dashboard-eyebrow">

            <span className="dashboard-eyebrow-dot" />

            {t(
              "dashboard.eyebrow"
            )}

          </div>

          <h1>
            {t(
              "dashboard.title"
            )}
          </h1>

          <p>
            {t(
              "dashboard.subtitle"
            )}
          </p>

        </div>

        <div className="dashboard-header-actions">

          <Link
            to="/daily-planner"
            className="dashboard-action secondary"
          >
            <span>▣</span>

            {t(
              "dashboard.planDay"
            )}
          </Link>

          <Link
            to="/goals"
            className="dashboard-action primary"
          >
            <span>+</span>

            {t(
              "dashboard.newGoal"
            )}
          </Link>

        </div>

      </header>

      {/* =================================================
          HERO SCORE
          ================================================= */}

      <section className="dashboard-hero-card">

        <div className="hero-card-background-grid" />

        <div className="hero-glow hero-glow-one" />

        <div className="hero-glow hero-glow-two" />

        <div className="hero-score-area">

          <div className="score-ring">

            <svg
              viewBox="0 0 160 160"
              className="score-svg"
            >

              <circle
                cx="80"
                cy="80"
                r="68"
                className="score-track"
              />

              <circle
                cx="80"
                cy="80"
                r="68"
                className="score-progress"
                style={{
                  strokeDashoffset:
                    427 -
                    (
                      427 *
                      lifeGrowthScore
                    ) /
                      100,
                }}
              />

            </svg>

            <div className="score-center">

              <span>
                {t(
                  "dashboard.lifeScore"
                )}
              </span>

              <strong>
                {lifeGrowthScore}
              </strong>

              <small>
                %
              </small>

            </div>

          </div>

        </div>

        <div className="hero-card-content">

          <div className="hero-card-label">

            <span
              className={`score-status ${scoreStatus}`}
            >
              {scoreStatus ===
              "start"
                ? "○"
                : "●"}
            </span>

            {t(
              "dashboard.currentMomentum"
            )}

          </div>

          <h2>
            {scoreMessage}
          </h2>

          <p>
            {t(
              "dashboard.heroDescription"
            )}
          </p>

          <div className="hero-metrics">

            <div>

              <strong>
                {
                  goalStats.progress
                }
                %
              </strong>

              <span>
                {t(
                  "dashboard.goals"
                )}
              </span>

            </div>

            <div>

              <strong>
                {
                  taskStats.progress
                }
                %
              </strong>

              <span>
                {t(
                  "dashboard.tasks"
                )}
              </span>

            </div>

            <div>

              <strong>
                {
                  habitStats.progress
                }
                %
              </strong>

              <span>
                {t(
                  "dashboard.habits"
                )}
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          KPI GRID
          ================================================= */}

      <section className="dashboard-kpi-grid">

        <KpiCard
          icon="◎"
          label={t(
            "dashboard.activeGoals"
          )}
          value={
            goalStats.active
          }
          detail={`${goalStats.completed} ${t(
            "dashboard.completed"
          )}`}
          progress={
            goalStats.progress
          }
          accent="purple"
          link="/goals"
        />

        <KpiCard
          icon="✓"
          label={t(
            "dashboard.todayTasks"
          )}
          value={
            taskStats.remaining
          }
          detail={`${taskStats.completed} ${t(
            "dashboard.completed"
          )}`}
          progress={
            taskStats.progress
          }
          accent="blue"
          link="/daily-planner"
        />

        <KpiCard
          icon="↻"
          label={t(
            "dashboard.habitsToday"
          )}
          value={
            habitStats.completed
          }
          detail={`${habitStats.total} ${t(
            "dashboard.total"
          )}`}
          progress={
            habitStats.progress
          }
          accent="green"
          link="/daily-planner"
        />

        <KpiCard
          icon="↗"
          label={t(
            "dashboard.overallProgress"
          )}
          value={`${lifeGrowthScore}%`}
          detail={t(
            "dashboard.goalMomentum"
          )}
          progress={
            lifeGrowthScore
          }
          accent="orange"
          link="/progress"
        />

      </section>

      {/* =================================================
          MAIN GRID
          ================================================= */}

      <section className="dashboard-main-grid">

        {/* =================================================
            GOALS
            ================================================= */}

        <div className="dashboard-panel goals-panel">

          <PanelHeader
            eyebrow={t(
              "dashboard.focus"
            )}
            title={t(
              "dashboard.goalProgress"
            )}
            action={t(
              "dashboard.viewAll"
            )}
            link="/goals"
          />

          {normalizedGoals.length ===
          0 ? (

            <EmptyState
              icon="◎"
              title={t(
                "dashboard.noGoals"
              )}
              description={t(
                "dashboard.noGoalsDescription"
              )}
              action={t(
                "dashboard.createGoal"
              )}
              link="/goals"
            />

          ) : (

            <div className="goal-list">

              {normalizedGoals
                .slice(0, 6)
                .map(
                  (
                    goal,
                    index
                  ) => {

                    const progress =
                      getMilestoneProgress(
                        goal
                      );

                    const completed =
                      isGoalCompleted(
                        goal
                      );

                    const goalId =
                      goal?.id ??
                      `dashboard-goal-${index}`;

                    const title =
                      safeString(
                        goal?.title,
                        t(
                          "dashboard.untitledGoal"
                        )
                      );

                    const category =
                      safeString(
                        goal?.category,
                        t(
                          "dashboard.personal"
                        )
                      );

                    return (

                      <div
                        className={`goal-row ${
                          completed
                            ? "goal-row-completed"
                            : ""
                        }`}
                        key={
                          goalId
                        }
                      >

                        <div className="goal-row-top">

                          <div className="goal-title-area">

                            <span
                              className={`goal-dot ${
                                completed
                                  ? "completed"
                                  : ""
                              }`}
                            />

                            <strong>
                              {title}
                            </strong>

                          </div>

                          <span className="goal-percent">
                            {progress}%
                          </span>

                        </div>

                        <div className="dashboard-progress">

                          <div
                            style={{
                              width:
                                `${progress}%`,
                            }}
                          />

                        </div>

                        <div className="goal-row-bottom">

                          <span>
                            {category}
                          </span>

                          <span>
                            {completed
                              ? t(
                                  "dashboard.completed"
                                )
                              : t(
                                  "dashboard.active"
                                )}
                          </span>

                        </div>

                      </div>

                    );
                  }
                )}

            </div>

          )}

        </div>

        {/* =================================================
            DAILY EXECUTION
            ================================================= */}

        <div className="dashboard-panel execution-panel">

          <PanelHeader
            eyebrow={t(
              "dashboard.execution"
            )}
            title={t(
              "dashboard.todayOverview"
            )}
            action={t(
              "dashboard.openPlanner"
            )}
            link="/daily-planner"
          />

          <div className="execution-score">

            <div className="execution-circle">

              <svg
                viewBox="0 0 120 120"
              >

                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  className="execution-track"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  className="execution-progress"
                  style={{
                    strokeDashoffset:
                      302 -
                      (
                        302 *
                        dailyExecutionStats.progress
                      ) /
                        100,
                  }}
                />

              </svg>

              <div>

                <strong>
                  {
                    dailyExecutionStats.progress
                  }
                  %
                </strong>

                <span>
                  {t(
                    "dashboard.complete"
                  )}
                </span>

              </div>

            </div>

            <div className="execution-copy">

              <strong>
                {
                  dailyExecutionStats.completed
                }{" "}
                /{" "}
                {
                  dailyExecutionStats.total
                }
              </strong>

              <span>
                {t(
                  "dashboard.tasksCompleted"
                )}
              </span>

              <p>

                {dailyExecutionStats.remaining >
                0
                  ? t(
                      "dashboard.tasksRemaining"
                    )
                  : t(
                      "dashboard.allTasksComplete"
                    )}

              </p>

            </div>

          </div>

          <div className="execution-stats">

            <MiniStat
              label={t(
                "dashboard.completed"
              )}
              value={
                dailyExecutionStats.completed
              }
            />

            <MiniStat
              label={t(
                "dashboard.remaining"
              )}
              value={
                dailyExecutionStats.remaining
              }
            />

            <MiniStat
              label={t(
                "dashboard.total"
              )}
              value={
                dailyExecutionStats.total
              }
            />

          </div>

        </div>

      </section>

      {/* =================================================
          BOTTOM GRID
          ================================================= */}

      <section className="dashboard-bottom-grid">

        {/* =================================================
            HABITS
            ================================================= */}

        <div className="dashboard-panel habit-panel">

          <PanelHeader
            eyebrow={t(
              "dashboard.consistency"
            )}
            title={t(
              "dashboard.habitMomentum"
            )}
            action={t(
              "dashboard.viewHabits"
            )}
            link="/daily-planner"
          />

          <div className="habit-progress">

            <div className="habit-number">

              <strong>
                {
                  habitStats.progress
                }
              </strong>

              <span>
                %
              </span>

            </div>

            <div className="habit-info">

              <strong>
                {
                  habitStats.completed
                }{" "}
                /{" "}
                {
                  habitStats.total
                }
              </strong>

              <span>
                {t(
                  "dashboard.habitsCompleted"
                )}
              </span>

            </div>

          </div>

          <div className="dashboard-progress large">

            <div
              style={{
                width:
                  `${habitStats.progress}%`,
              }}
            />

          </div>

          <p className="panel-description">
            {t(
              "dashboard.habitDescription"
            )}
          </p>

        </div>

        {/* =================================================
            QUICK ACTIONS
            ================================================= */}

        <div className="dashboard-panel quick-panel">

          <PanelHeader
            eyebrow={t(
              "dashboard.shortcuts"
            )}
            title={t(
              "dashboard.quickActions"
            )}
          />

          <div className="quick-actions">

            <QuickAction
              icon="◎"
              title={t(
                "dashboard.goals"
              )}
              description={t(
                "dashboard.manageGoals"
              )}
              link="/goals"
            />

            <QuickAction
              icon="▣"
              title={t(
                "dashboard.planner"
              )}
              description={t(
                "dashboard.planToday"
              )}
              link="/daily-planner"
            />

            <QuickAction
              icon="↗"
              title={t(
                "dashboard.progress"
              )}
              description={t(
                "dashboard.reviewProgress"
              )}
              link="/progress"
            />

            <QuickAction
              icon="★"
              title={t(
                "dashboard.achievements"
              )}
              description={t(
                "dashboard.seeAchievements"
              )}
              link="/achievements"
            />

          </div>

        </div>

      </section>

      {/* =================================================
          INSIGHT
          ================================================= */}

      <section className="dashboard-insight">

        <div className="insight-symbol">
          ✦
        </div>

        <div>

          <span>
            {t(
              "dashboard.dailyPrinciple"
            )}
          </span>

          <p>
            {t(
              "dashboard.principleText"
            )}
          </p>

        </div>

      </section>

    </div>
  );
}

/* =========================================================
   KPI CARD
   ========================================================= */

function KpiCard({
  icon,
  label,
  value,
  detail,
  progress,
  accent,
  link,
}) {
  const safeProgress =
    clampProgress(
      progress
    );

  return (
    <Link
      to={link}
      className={`kpi-card ${accent}`}
    >

      <div className="kpi-top">

        <div className="kpi-icon">
          {icon}
        </div>

        <span className="kpi-arrow">
          ↗
        </span>

      </div>

      <div className="kpi-content">

        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {detail}
        </small>

      </div>

      <div className="kpi-progress">

        <div
          style={{
            width:
              `${safeProgress}%`,
          }}
        />

      </div>

    </Link>
  );
}

/* =========================================================
   PANEL HEADER
   ========================================================= */

function PanelHeader({
  eyebrow,
  title,
  action,
  link,
}) {
  return (
    <div className="panel-header">

      <div>

        <span>
          {eyebrow}
        </span>

        <h2>
          {title}
        </h2>

      </div>

      {action &&
        link && (
          <Link
            to={link}
            className="panel-action"
          >
            {action}

            <span>
              →
            </span>
          </Link>
        )}

    </div>
  );
}

/* =========================================================
   MINI STAT
   ========================================================= */

function MiniStat({
  label,
  value,
}) {
  return (
    <div className="mini-stat">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

    </div>
  );
}

/* =========================================================
   EMPTY STATE
   ========================================================= */

function EmptyState({
  icon,
  title,
  description,
  action,
  link,
}) {
  return (
    <div className="dashboard-empty">

      <div className="empty-icon">
        {icon}
      </div>

      <strong>
        {title}
      </strong>

      <p>
        {description}
      </p>

      <Link
        to={link}
        className="empty-action"
      >
        {action}

        <span>
          →
        </span>
      </Link>

    </div>
  );
}

/* =========================================================
   QUICK ACTION
   ========================================================= */

function QuickAction({
  icon,
  title,
  description,
  link,
}) {
  return (
    <Link
      to={link}
      className="quick-action"
    >

      <div className="quick-action-icon">
        {icon}
      </div>

      <div>

        <strong>
          {title}
        </strong>

        <span>
          {description}
        </span>

      </div>

      <span className="quick-action-arrow">
        →
      </span>

    </Link>
  );
}

/* =========================================================
   EXPORT
   ========================================================= */

export default Dashboard;