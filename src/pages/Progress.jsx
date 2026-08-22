import { useEffect, useMemo, useState } from "react";
import "./Progress.css";

/* =========================================================
   STORAGE
   ========================================================= */

const DAILY_PLANNER_STORAGE_KEY =
  "lifeGrowth_dailyPlanner";

const GOALS_STORAGE_KEYS = [
  "lifeGrowth_goals",
  "lifeGrowthGoals",
  "goals",
];


/* =========================================================
   SAFE STORAGE
   ========================================================= */

function readStorage(keys, fallback = null) {
  const storageKeys = Array.isArray(keys)
    ? keys
    : [keys];

  for (const key of storageKeys) {
    try {
      const saved = localStorage.getItem(key);

      if (!saved) continue;

      const parsed = JSON.parse(saved);

      if (parsed !== null && parsed !== undefined) {
        return parsed;
      }
    } catch (error) {
      console.warn(
        `Could not read ${key}:`,
        error
      );
    }
  }

  return fallback;
}


/* =========================================================
   ARRAY NORMALIZER
   ========================================================= */

function toArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (
    value &&
    typeof value === "object"
  ) {
    if (Array.isArray(value.items)) {
      return value.items;
    }

    if (Array.isArray(value.data)) {
      return value.data;
    }

    if (Array.isArray(value.plans)) {
      return value.plans;
    }
  }

  return [];
}


/* =========================================================
   BOOLEAN NORMALIZER
   ========================================================= */

function isCompletedValue(value) {
  if (value === true) {
    return true;
  }

  if (typeof value === "number") {
    return value === 1;
  }

  if (typeof value === "string") {
    const normalized =
      value.trim().toLowerCase();

    return (
      normalized === "true" ||
      normalized === "completed" ||
      normalized === "complete" ||
      normalized === "done" ||
      normalized === "finished" ||
      normalized === "yes"
    );
  }

  return false;
}


/* =========================================================
   TASK COMPLETION
   ========================================================= */

function isTaskCompleted(task) {
  if (!task) {
    return false;
  }

  return (
    isCompletedValue(task.completed) ||
    isCompletedValue(task.done) ||
    isCompletedValue(task.isCompleted) ||
    isCompletedValue(task.completedToday) ||
    isCompletedValue(task.todayCompleted) ||
    task.status === "Completed" ||
    task.status === "completed" ||
    task.status === "Done" ||
    task.status === "done"
  );
}


/* =========================================================
   HABIT COMPLETION
   ========================================================= */

function isHabitCompleted(habit) {
  if (!habit) {
    return false;
  }

  return (
    isCompletedValue(habit.completed) ||
    isCompletedValue(habit.done) ||
    isCompletedValue(habit.isCompleted) ||
    isCompletedValue(habit.completedToday) ||
    isCompletedValue(habit.todayCompleted) ||
    isCompletedValue(habit.isCompletedToday) ||
    habit.status === "Completed" ||
    habit.status === "completed" ||
    habit.status === "Done" ||
    habit.status === "done"
  );
}


/* =========================================================
   GOAL PROGRESS
   ========================================================= */

function getGoalProgress(goal) {
  if (!goal) {
    return 0;
  }

  const values = [
    goal.progress,
    goal.percentage,
    goal.completion,
  ];

  for (const value of values) {
    const number = Number(value);

    if (Number.isFinite(number)) {
      return Math.min(
        100,
        Math.max(0, number)
      );
    }
  }

  return 0;
}


/* =========================================================
   GOAL TITLE
   ========================================================= */

function getGoalTitle(goal) {
  return (
    goal?.title ||
    goal?.name ||
    goal?.goal ||
    "Untitled Goal"
  );
}


/* =========================================================
   TODAY DATE
   ========================================================= */

function isSameCalendarDate(
  value,
  today = new Date()
) {
  if (!value) {
    return false;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return (
    date.getFullYear() ===
      today.getFullYear() &&
    date.getMonth() ===
      today.getMonth() &&
    date.getDate() ===
      today.getDate()
  );
}


/* =========================================================
   FIND DATE INSIDE OBJECT
   ========================================================= */

function objectMatchesToday(object) {
  if (!object) {
    return false;
  }

  const possibleDates = [
    object.date,
    object.dayDate,
    object.calendarDate,
    object.isoDate,
    object.createdDate,
  ];

  return possibleDates.some(
    (value) =>
      value &&
      isSameCalendarDate(value)
  );
}


/* =========================================================
   DAILY PLANNER EXTRACTION
   ========================================================= */

/*
  Daily Planner is now the source of truth.

  Supported structures include:

  [
    {
      day: 1,
      plans: [...]
    }
  ]

  OR

  {
    days: [
      {
        day: 1,
        plans: [...]
      }
    ]
  }

  OR

  {
    1: {
      plans: [...]
    },
    2: {
      plans: [...]
    }
  }
*/

function getPlannerDays(plannerData) {
  if (!plannerData) {
    return [];
  }

  /* Array of days */
  if (Array.isArray(plannerData)) {
    return plannerData;
  }

  /* { days: [...] } */
  if (
    Array.isArray(
      plannerData.days
    )
  ) {
    return plannerData.days;
  }

  /* { data: [...] } */
  if (
    Array.isArray(
      plannerData.data
    )
  ) {
    return plannerData.data;
  }

  /* { items: [...] } */
  if (
    Array.isArray(
      plannerData.items
    )
  ) {
    return plannerData.items;
  }

  /*
    Object keyed by day number:
    {
      "1": {...},
      "2": {...}
    }
  */
  if (
    typeof plannerData === "object"
  ) {
    return Object.entries(
      plannerData
    )
      .filter(
        ([key]) =>
          ![
            "version",
            "settings",
            "metadata",
          ].includes(key)
      )
      .map(
        ([key, value]) => ({
          ...(value || {}),
          dayNumber:
            value?.dayNumber ??
            value?.day ??
            Number(key),
        })
      )
      .filter(
        (day) =>
          day &&
          typeof day === "object"
      );
  }

  return [];
}


/* =========================================================
   EXTRACT PLANS
   ========================================================= */

function getPlansFromDay(day) {
  if (!day) {
    return [];
  }

  if (Array.isArray(day.plans)) {
    return day.plans;
  }

  if (Array.isArray(day.items)) {
    return day.items;
  }

  if (Array.isArray(day.data)) {
    return day.data;
  }

  return [];
}


/* =========================================================
   EXTRACT TASKS FROM PLANS
   ========================================================= */

function getTasksFromPlannerDays(days) {
  const tasks = [];

  days.forEach((day) => {
    const plans =
      getPlansFromDay(day);

    plans.forEach((plan) => {
      const planTasks =
        Array.isArray(plan?.tasks)
          ? plan.tasks
          : [];

      planTasks.forEach((task) => {
        tasks.push({
          ...task,

          plannerDay:
            day?.dayNumber ??
            day?.day ??
            day?.number,

          plannerDate:
            day?.date ??
            day?.dayDate ??
            day?.calendarDate,

          planId: plan?.id,

          planTitle:
            plan?.title ||
            plan?.name ||
            "",
        });
      });
    });
  });

  return tasks;
}


/* =========================================================
   EXTRACT HABITS FROM PLANS
   ========================================================= */

function getHabitsFromPlannerDays(days) {
  const habits = [];

  days.forEach((day) => {
    const plans =
      getPlansFromDay(day);

    plans.forEach((plan) => {
      const planHabits =
        Array.isArray(plan?.habits)
          ? plan.habits
          : [];

      planHabits.forEach((habit) => {
        habits.push({
          ...habit,

          plannerDay:
            day?.dayNumber ??
            day?.day ??
            day?.number,

          plannerDate:
            day?.date ??
            day?.dayDate ??
            day?.calendarDate,

          planId: plan?.id,

          planTitle:
            plan?.title ||
            plan?.name ||
            "",
        });
      });
    });
  });

  return habits;
}


/* =========================================================
   CURRENT PLANNER DAY
   ========================================================= */

function findTodayPlannerDay(days) {
  if (!Array.isArray(days)) {
    return null;
  }

  /*
    First try explicit date fields.
  */

  const dateMatch =
    days.find((day) =>
      objectMatchesToday(day)
    );

  if (dateMatch) {
    return dateMatch;
  }

  /*
    If the day object itself has a date.
    */

  const planDateMatch =
    days.find((day) => {
      const plans =
        getPlansFromDay(day);

      return plans.some(
        (plan) =>
          objectMatchesToday(plan)
      );
    });

  if (planDateMatch) {
    return planDateMatch;
  }

  /*
    If Daily Planner stores JavaScript
    day information as todayDay.
  */

  const todayDay =
    new Date().getDate();

  const numericMatch =
    days.find((day) => {
      const number =
        Number(
          day?.dayNumber ??
          day?.day ??
          day?.number
        );

      return (
        Number.isFinite(number) &&
        number === todayDay
      );
    });

  return numericMatch || null;
}


/* =========================================================
   PROGRESS PAGE
   ========================================================= */

function Progress() {

  /* =======================================================
     FORCE REFRESH WHEN DAILY PLANNER CHANGES
     ======================================================= */

  const [refreshKey, setRefreshKey] =
    useState(0);


  useEffect(() => {

    const refresh = () => {
      setRefreshKey(
        (value) => value + 1
      );
    };


    window.addEventListener(
      "storage",
      refresh
    );

    window.addEventListener(
      "focus",
      refresh
    );


    /*
      Same-tab localStorage changes do not
      automatically trigger "storage".

      Therefore we periodically check the
      Daily Planner.
    */

    const interval =
      setInterval(
        refresh,
        1000
      );


    return () => {

      window.removeEventListener(
        "storage",
        refresh
      );

      window.removeEventListener(
        "focus",
        refresh
      );

      clearInterval(interval);
    };

  }, []);


  /* =======================================================
     LOAD GOALS
     ======================================================= */

  const goals = useMemo(() => {

    const saved =
      readStorage(
        GOALS_STORAGE_KEYS,
        []
      );

    if (Array.isArray(saved)) {
      return saved;
    }

    if (
      saved &&
      Array.isArray(saved.goals)
    ) {
      return saved.goals;
    }

    return [];

  }, [refreshKey]);


  /* =======================================================
     LOAD DAILY PLANNER
     ======================================================= */

  const plannerData = useMemo(() => {

    return readStorage(
      DAILY_PLANNER_STORAGE_KEY,
      null
    );

  }, [refreshKey]);


  /* =======================================================
     PLANNER DAYS
     ======================================================= */

  const plannerDays = useMemo(() => {

    return getPlannerDays(
      plannerData
    );

  }, [plannerData]);


  /* =======================================================
     TODAY'S PLANNER DAY
     ======================================================= */

  const todayPlannerDay = useMemo(() => {

    return findTodayPlannerDay(
      plannerDays
    );

  }, [plannerDays]);


  /* =======================================================
     ALL PLANNER TASKS
     ======================================================= */

  const plannerTasks = useMemo(() => {

    return getTasksFromPlannerDays(
      plannerDays
    );

  }, [plannerDays]);


  /* =======================================================
     ALL PLANNER HABITS
     ======================================================= */

  const plannerHabits = useMemo(() => {

    return getHabitsFromPlannerDays(
      plannerDays
    );

  }, [plannerDays]);


  /* =======================================================
     TODAY TASKS
     ======================================================= */

  const todayTasks = useMemo(() => {

    /*
      Best case:
      today planner day exists.

      Use only tasks belonging to that day.
    */

    if (todayPlannerDay) {

      const plans =
        getPlansFromDay(
          todayPlannerDay
        );

      const tasks = [];

      plans.forEach((plan) => {

        const planTasks =
          Array.isArray(plan?.tasks)
            ? plan.tasks
            : [];

        planTasks.forEach((task) => {

          tasks.push({
            ...task,
            planId: plan?.id,
            planTitle:
              plan?.title ||
              plan?.name ||
              "",
          });

        });

      });

      return tasks;
    }


    /*
      Fallback:
      explicit date on tasks.
    */

    const datedTasks =
      plannerTasks.filter(
        (task) =>
          task?.date &&
          isSameCalendarDate(
            task.date
          )
      );

    return datedTasks;

  }, [
    todayPlannerDay,
    plannerTasks,
  ]);


  /* =======================================================
     TODAY HABITS
     ======================================================= */

  const todayHabits = useMemo(() => {

    if (todayPlannerDay) {

      const plans =
        getPlansFromDay(
          todayPlannerDay
        );

      const habits = [];

      plans.forEach((plan) => {

        const planHabits =
          Array.isArray(plan?.habits)
            ? plan.habits
            : [];

        planHabits.forEach((habit) => {

          habits.push({
            ...habit,
            planId: plan?.id,
            planTitle:
              plan?.title ||
              plan?.name ||
              "",
          });

        });

      });

      return habits;
    }


    const datedHabits =
      plannerHabits.filter(
        (habit) =>
          habit?.date &&
          isSameCalendarDate(
            habit.date
          )
      );

    return datedHabits;

  }, [
    todayPlannerDay,
    plannerHabits,
  ]);


  /* =======================================================
     DAILY STATISTICS
     ======================================================= */

  const dailyStats = useMemo(() => {

    const completedTasks =
      todayTasks.filter(
        isTaskCompleted
      ).length;


    const completedHabits =
      todayHabits.filter(
        isHabitCompleted
      ).length;


    const total =
      todayTasks.length +
      todayHabits.length;


    const completed =
      completedTasks +
      completedHabits;


    const completion =
      total > 0
        ? Math.round(
            (completed / total) * 100
          )
        : 0;


    return {
      totalTasks:
        todayTasks.length,

      totalHabits:
        todayHabits.length,

      completedTasks,

      completedHabits,

      total,

      completed,

      completion,
    };

  }, [
    todayTasks,
    todayHabits,
  ]);


  /* =======================================================
     GOAL ANALYTICS
     ======================================================= */

  const goalAnalytics = useMemo(() => {

    const total =
      goals.length;


    const completed =
      goals.filter(
        (goal) =>
          goal?.status ===
            "Completed" ||
          goal?.status ===
            "completed" ||
          getGoalProgress(
            goal
          ) >= 100
      ).length;


    const active =
      goals.filter(
        (goal) =>
          goal?.status !==
            "Completed" &&
          goal?.status !==
            "completed" &&
          getGoalProgress(
            goal
          ) < 100
      ).length;


    const progressValues =
      goals.map(
        getGoalProgress
      );


    const average =
      total > 0
        ? Math.round(
            progressValues.reduce(
              (sum, value) =>
                sum + value,
              0
            ) / total
          )
        : 0;


    const completionRate =
      total > 0
        ? Math.round(
            (completed / total) * 100
          )
        : 0;


    let milestoneTotal = 0;
    let milestoneCompleted = 0;


    goals.forEach((goal) => {

      const milestones =
        Array.isArray(
          goal?.milestones
        )
          ? goal.milestones
          : [];


      milestoneTotal +=
        milestones.length;


      milestoneCompleted +=
        milestones.filter(
          (milestone) =>
            isCompletedValue(
              milestone?.completed
            ) ||
            isCompletedValue(
              milestone?.done
            ) ||
            milestone?.status ===
              "Completed" ||
            milestone?.status ===
              "completed"
        ).length;

    });


    const milestoneRate =
      milestoneTotal > 0
        ? Math.round(
            (milestoneCompleted /
              milestoneTotal) *
              100
          )
        : 0;


    return {
      total,
      active,
      completed,
      average,
      completionRate,
      milestoneTotal,
      milestoneCompleted,
      milestoneRate,
    };

  }, [goals]);


  /* =======================================================
     LIFE SCORE
     ======================================================= */

  const lifeScore = useMemo(() => {

    const goalProgress =
      goalAnalytics.average;


    const goalCompletion =
      goalAnalytics.completionRate;


    const activity =
      dailyStats.completion;


    /*
      Same scoring model as Dashboard:
      Goals + Tasks + Habits

      Goal = 40%
      Tasks = 30%
      Habits = 30%
    */

    const taskProgress =
      dailyStats.totalTasks > 0
        ? Math.round(
            (
              dailyStats.completedTasks /
              dailyStats.totalTasks
            ) * 100
          )
        : 0;


    const habitProgress =
      dailyStats.totalHabits > 0
        ? Math.round(
            (
              dailyStats.completedHabits /
              dailyStats.totalHabits
            ) * 100
          )
        : 0;


    let score = 0;


    /*
      If there is no daily activity,
      do not allow empty tasks/habits
      to artificially destroy the score.
    */

    const hasGoals =
      goalAnalytics.total > 0;

    const hasTasks =
      dailyStats.totalTasks > 0;

    const hasHabits =
      dailyStats.totalHabits > 0;


    const components = [];


    if (hasGoals) {
      components.push({
        value: goalProgress,
        weight: 0.4,
      });
    }


    if (hasTasks) {
      components.push({
        value: taskProgress,
        weight: 0.3,
      });
    }


    if (hasHabits) {
      components.push({
        value: habitProgress,
        weight: 0.3,
      });
    }


    if (components.length > 0) {

      const totalWeight =
        components.reduce(
          (sum, item) =>
            sum + item.weight,
          0
        );


      score =
        components.reduce(
          (sum, item) =>
            sum +
            item.value *
              (
                item.weight /
                totalWeight
              ),
          0
        );

    }


    /*
      Keep activity variable referenced so
      the calculation remains clear.
    */

    void goalCompletion;
    void activity;


    return Math.min(
      100,
      Math.max(
        0,
        Math.round(score)
      )
    );

  }, [
    goalAnalytics,
    dailyStats,
  ]);


  /* =======================================================
     JOURNEY STATUS
     ======================================================= */

  const journeyStatus =
    useMemo(() => {

      if (lifeScore >= 90) {

        return {
          label:
            "Excellent Momentum",

          description:
            "You are consistently moving toward the life you want.",

          icon: "✦",
        };

      }


      if (lifeScore >= 75) {

        return {
          label:
            "Strong Momentum",

          description:
            "Your actions are creating meaningful progress.",

          icon: "↗",
        };

      }


      if (lifeScore >= 50) {

        return {
          label: "Growing",

          description:
            "You are making progress. Keep building consistency.",

          icon: "◈",
        };

      }


      if (lifeScore > 0) {

        return {
          label: "Building",

          description:
            "Small consistent actions are starting to compound.",

          icon: "◆",
        };

      }


      return {
        label:
          "Ready to Begin",

        description:
          "Set a direction and start taking deliberate action.",

        icon: "○",
      };

    }, [
      lifeScore,
    ]);


  /* =======================================================
     GOAL DISTRIBUTION
     ======================================================= */

  const goalDistribution =
    useMemo(() => {

      let starting = 0;
      let building = 0;
      let progressing = 0;
      let advanced = 0;


      goals.forEach((goal) => {

        const progress =
          getGoalProgress(
            goal
          );


        if (progress >= 75) {
          advanced++;

        } else if (
          progress >= 40
        ) {
          progressing++;

        } else if (
          progress > 0
        ) {
          building++;

        } else {
          starting++;
        }

      });


      return {
        starting,
        building,
        progressing,
        advanced,
      };

    }, [goals]);


  /* =======================================================
     TOP GOALS
     ======================================================= */

  const topGoals =
    useMemo(() => {

      return [...goals]
        .sort(
          (a, b) =>
            getGoalProgress(b) -
            getGoalProgress(a)
        )
        .slice(0, 5);

    }, [goals]);


  /* =======================================================
     NEEDS ATTENTION
     ======================================================= */

  const needsAttention =
    useMemo(() => {

      return [...goals]
        .filter(
          (goal) =>
            goal?.status !==
              "Completed" &&
            goal?.status !==
              "completed" &&
            getGoalProgress(
              goal
            ) < 100
        )
        .sort(
          (a, b) =>
            getGoalProgress(a) -
            getGoalProgress(b)
        )
        .slice(0, 3);

    }, [goals]);


  /* =======================================================
     DATE
     ======================================================= */

  const today =
    new Date();


  const formattedDate =
    today.toLocaleDateString(
      undefined,
      {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );


  /* =======================================================
     CLAMP
     ======================================================= */

  const clamp = (value) => {

    return Math.min(
      100,
      Math.max(
        0,
        Number(value) || 0
      )
    );

  };


  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="progress-page">

      {/* =================================================
          HERO
          ================================================= */}

      <header className="progress-hero">

        <div className="progress-hero-content">

          <div className="progress-eyebrow">

            <span className="progress-eyebrow-dot" />

            PERSONAL GROWTH ANALYTICS

          </div>


          <h1>

            Know where you are.

            <span>
              {" "}Build where you're going.
            </span>

          </h1>


          <p>

            Your progress is not one number.
            It is the result of the goals you
            pursue, the habits you repeat, and
            the actions you take every day.

          </p>


          <div className="progress-date">
            {formattedDate}
          </div>

        </div>


        {/* LIFE SCORE */}

        <div className="life-score-orb">

          <div className="life-score-ring">

            <div className="life-score-inner">

              <span>
                LIFE SCORE
              </span>

              <strong>
                {lifeScore}
              </strong>

              <small>
                / 100
              </small>

            </div>

          </div>

        </div>

      </header>


      {/* =================================================
          JOURNEY STATUS
          ================================================= */}

      <section className="journey-status">

        <div className="journey-status-icon">
          {journeyStatus.icon}
        </div>

        <div>

          <span>
            CURRENT POSITION
          </span>

          <h2>
            {journeyStatus.label}
          </h2>

          <p>
            {journeyStatus.description}
          </p>

        </div>

      </section>


      {/* =================================================
          CORE METRICS
          ================================================= */}

      <section className="progress-metrics">

        <article className="metric-card">

          <div className="metric-icon">
            ◎
          </div>

          <div>

            <span>
              GOAL PROGRESS
            </span>

            <strong>
              {goalAnalytics.average}%
            </strong>

            <small>
              Average across goals
            </small>

          </div>

        </article>


        <article className="metric-card">

          <div className="metric-icon">
            ✓
          </div>

          <div>

            <span>
              GOALS COMPLETED
            </span>

            <strong>
              {goalAnalytics.completionRate}%
            </strong>

            <small>
              {goalAnalytics.completed} of{" "}
              {goalAnalytics.total}
            </small>

          </div>

        </article>


        <article className="metric-card">

          <div className="metric-icon">
            ◇
          </div>

          <div>

            <span>
              DAILY ACTIVITY
            </span>

            <strong>
              {dailyStats.completion}%
            </strong>

            <small>
              Tasks + habits today
            </small>

          </div>

        </article>


        <article className="metric-card">

          <div className="metric-icon">
            ◆
          </div>

          <div>

            <span>
              MILESTONES
            </span>

            <strong>
              {goalAnalytics.milestoneRate}%
            </strong>

            <small>
              {goalAnalytics.milestoneCompleted}{" "}
              of{" "}
              {goalAnalytics.milestoneTotal}
            </small>

          </div>

        </article>

      </section>


      {/* =================================================
          MAIN ANALYTICS
          ================================================= */}

      <section className="analytics-grid">

        {/* OVERALL */}

        <article className="analytics-card overall-card">

          <div className="analytics-header">

            <div>

              <span className="section-kicker">
                YOUR POSITION
              </span>

              <h2>
                Overall Growth
              </h2>

            </div>

            <span className="analytics-value">
              {lifeScore}%
            </span>

          </div>


          <div className="large-progress">

            <div
              className="large-progress-fill"
              style={{
                width:
                  `${lifeScore}%`,
              }}
            />

          </div>


          <div className="progress-scale">

            <span>Starting</span>
            <span>Building</span>
            <span>Growing</span>
            <span>Strong</span>
            <span>Excellent</span>

          </div>


          <div className="growth-breakdown">

            <div>
              <span>Goals</span>

              <strong>
                {goalAnalytics.average}%
              </strong>
            </div>


            <div>
              <span>Tasks</span>

              <strong>
                {dailyStats.totalTasks > 0
                  ? Math.round(
                      (
                        dailyStats.completedTasks /
                        dailyStats.totalTasks
                      ) * 100
                    )
                  : 0}%
              </strong>
            </div>


            <div>
              <span>Habits</span>

              <strong>
                {dailyStats.totalHabits > 0
                  ? Math.round(
                      (
                        dailyStats.completedHabits /
                        dailyStats.totalHabits
                      ) * 100
                    )
                  : 0}%
              </strong>
            </div>

          </div>

        </article>


        {/* DISTRIBUTION */}

        <article className="analytics-card">

          <div className="analytics-header">

            <div>

              <span className="section-kicker">
                DISTRIBUTION
              </span>

              <h2>
                Goal Momentum
              </h2>

            </div>

          </div>


          <div className="distribution-chart">

            <div className="distribution-ring">

              <div>

                <strong>
                  {goalAnalytics.total}
                </strong>

                <span>
                  Goals
                </span>

              </div>

            </div>


            <div className="distribution-legend">

              <div>
                <i className="legend-starting" />
                <span>Starting</span>

                <strong>
                  {goalDistribution.starting}
                </strong>
              </div>


              <div>
                <i className="legend-building" />
                <span>Building</span>

                <strong>
                  {goalDistribution.building}
                </strong>
              </div>


              <div>
                <i className="legend-progressing" />
                <span>Progressing</span>

                <strong>
                  {goalDistribution.progressing}
                </strong>
              </div>


              <div>
                <i className="legend-advanced" />
                <span>Advanced</span>

                <strong>
                  {goalDistribution.advanced}
                </strong>
              </div>

            </div>

          </div>

        </article>

      </section>


      {/* =================================================
          GOAL PROGRESS
          ================================================= */}

      <section className="analytics-card goal-chart-card">

        <div className="analytics-header">

          <div>

            <span className="section-kicker">
              LONG-TERM DIRECTION
            </span>

            <h2>
              Goal Progress
            </h2>

            <p>
              See how each important outcome is
              moving forward.
            </p>

          </div>

          <span className="chart-count">

            {goals.length}{" "}

            {goals.length === 1
              ? "goal"
              : "goals"}

          </span>

        </div>


        {topGoals.length === 0 ? (

          <div className="progress-empty">

            <div>
              ◎
            </div>

            <h3>
              Your progress story starts here.
            </h3>

            <p>
              Create your first goal and your
              progress will appear here.
            </p>

          </div>

        ) : (

          <div className="goal-chart-list">

            {topGoals.map(
              (goal, index) => {

                const progress =
                  clamp(
                    getGoalProgress(
                      goal
                    )
                  );


                return (

                  <div
                    className="goal-chart-row"
                    key={
                      goal?.id ||
                      `${getGoalTitle(
                        goal
                      )}-${index}`
                    }
                  >

                    <div className="goal-chart-info">

                      <div>

                        <span>
                          {goal?.category ||
                            "General"}
                        </span>

                        <h3>
                          {getGoalTitle(
                            goal
                          )}
                        </h3>

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>


                    <div className="goal-chart-track">

                      <div
                        className="goal-chart-fill"
                        style={{
                          width:
                            `${progress}%`,
                        }}
                      />

                    </div>

                  </div>

                );

              }
            )}

          </div>

        )}

      </section>


      {/* =================================================
          DAILY ACTIVITY
          ================================================= */}

      <section className="activity-section">

        <div className="section-title">

          <div>

            <span className="section-kicker">
              TODAY
            </span>

            <h2>
              Daily Activity
            </h2>

            <p>
              Your small actions create your
              long-term results.
            </p>

          </div>

        </div>


        <div className="activity-grid">

          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ✓
              </span>

              <strong>
                {dailyStats.completedTasks}
              </strong>

            </div>

            <h3>
              Tasks Completed
            </h3>

            <p>

              {dailyStats.totalTasks > 0
                ? `${dailyStats.completedTasks} of ${dailyStats.totalTasks} tasks completed`
                : "No tasks recorded yet."}

            </p>

          </article>


          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ◆
              </span>

              <strong>
                {dailyStats.completedHabits}
              </strong>

            </div>

            <h3>
              Habits Completed
            </h3>

            <p>

              {dailyStats.totalHabits > 0
                ? `${dailyStats.completedHabits} of ${dailyStats.totalHabits} habits completed`
                : "No habits recorded yet."}

            </p>

          </article>


          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ↗
              </span>

              <strong>
                {dailyStats.completion}%
              </strong>

            </div>

            <h3>
              Daily Score
            </h3>

            <p>
              Your combined activity level
              for today.
            </p>

          </article>

        </div>

      </section>


      {/* =================================================
          MILESTONES
          ================================================= */}

      <section className="analytics-card milestone-card">

        <div className="analytics-header">

          <div>

            <span className="section-kicker">
              EXECUTION
            </span>

            <h2>
              Milestone Progress
            </h2>

            <p>
              Your goals become achievable when
              broken into smaller actions.
            </p>

          </div>

          <strong>
            {goalAnalytics.milestoneCompleted}/
            {goalAnalytics.milestoneTotal}
          </strong>

        </div>


        <div className="milestone-progress">

          <div
            style={{
              width:
                `${goalAnalytics.milestoneRate}%`,
            }}
          />

        </div>


        <div className="milestone-footer">

          <span>
            Completed
          </span>

          <strong>
            {goalAnalytics.milestoneRate}%
          </strong>

          <span>
            Overall
          </span>

        </div>

      </section>


      {/* =================================================
          ATTENTION + ACHIEVEMENT
          ================================================= */}

      <section className="two-column-section">

        {/* ATTENTION */}

        <article className="analytics-card">

          <div className="analytics-header">

            <div>

              <span className="section-kicker">
                FOCUS
              </span>

              <h2>
                Needs Attention
              </h2>

            </div>

          </div>


          {needsAttention.length === 0 ? (

            <div className="mini-empty">

              <span>
                ✓
              </span>

              <p>
                Nothing needs attention right now.
              </p>

            </div>

          ) : (

            <div className="attention-list">

              {needsAttention.map(
                (goal, index) => {

                  const progress =
                    clamp(
                      getGoalProgress(
                        goal
                      )
                    );


                  return (

                    <div
                      className="attention-item"
                      key={
                        goal?.id ||
                        `${getGoalTitle(
                          goal
                        )}-${index}`
                      }
                    >

                      <div>

                        <h3>
                          {getGoalTitle(
                            goal
                          )}
                        </h3>

                        <span>
                          {goal?.category ||
                            "General"}
                        </span>

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>

                  );

                }
              )}

            </div>

          )}

        </article>


        {/* ACHIEVEMENT */}

        <article className="analytics-card achievement-card">

          <span className="section-kicker">
            YOUR JOURNEY
          </span>


          <div className="achievement-icon">
            ✦
          </div>


          <h2>

            {goalAnalytics.completed > 0
              ? "You are proving that consistency works."
              : "Your next achievement is waiting."}

          </h2>


          <p>

            {goalAnalytics.completed > 0

              ? `You have completed ${goalAnalytics.completed} ${
                  goalAnalytics.completed === 1
                    ? "goal"
                    : "goals"
                }. Keep turning intention into action.`

              : "Keep working on your goals. Every completed milestone moves you closer."}

          </p>

        </article>

      </section>


      {/* =================================================
          ALL GOALS
          ================================================= */}

      <section className="analytics-card goal-details-card">

        <div className="analytics-header">

          <div>

            <span className="section-kicker">
              COMPLETE OVERVIEW
            </span>

            <h2>
              All Goals
            </h2>

          </div>

          <span>
            {goalAnalytics.total}
          </span>

        </div>


        {goals.length === 0 ? (

          <div className="progress-empty">

            <h3>
              No goals yet
            </h3>

            <p>
              Add a goal to start measuring your
              long-term progress.
            </p>

          </div>

        ) : (

          <div className="all-goals-list">

            {goals.map(
              (goal, index) => {

                const progress =
                  clamp(
                    getGoalProgress(
                      goal
                    )
                  );


                const isCompleted =
                  goal?.status ===
                    "Completed" ||
                  goal?.status ===
                    "completed" ||
                  progress >= 100;


                return (

                  <div
                    className="all-goal-item"
                    key={
                      goal?.id ||
                      `${getGoalTitle(
                        goal
                      )}-${index}`
                    }
                  >

                    <div className="all-goal-main">

                      <div>

                        <span className="goal-category">

                          {goal?.category ||
                            "General"}

                        </span>


                        <h3>
                          {getGoalTitle(
                            goal
                          )}
                        </h3>

                      </div>


                      <strong>
                        {progress}%
                      </strong>

                    </div>


                    <div className="all-goal-progress">

                      <div
                        style={{
                          width:
                            `${progress}%`,
                        }}
                      />

                    </div>


                    <div className="all-goal-meta">

                      <span
                        className={
                          isCompleted
                            ? "status-complete"
                            : "status-active"
                        }
                      >

                        {isCompleted
                          ? "✓ Completed"
                          : "● Active"}

                      </span>


                      {goal?.deadline && (

                        <span>

                          Target:{" "}
                          {goal.deadline}

                        </span>

                      )}

                    </div>

                  </div>

                );

              }
            )}

          </div>

        )}

      </section>


      {/* =================================================
          FINAL MESSAGE
          ================================================= */}

      <section className="progress-final-card">

        <div>

          <span className="section-kicker">
            KEEP GOING
          </span>

          <h2>
            Progress is built one deliberate
            action at a time.
          </h2>

          <p>
            You do not need to have everything
            figured out. You only need to keep
            moving in the right direction.
          </p>

        </div>


        <div className="final-score">

          {lifeScore}

          <span>
            /100
          </span>

        </div>

      </section>

    </div>
  );
}


/* =========================================================
   EXPORT
   ========================================================= */

export default Progress;