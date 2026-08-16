import { useEffect, useMemo, useState } from "react";
import "./DailyPlanner.css";
import { useLanguage } from "../context/LanguageContext";

const STORAGE_KEY = "lifeGrowth_dailyPlanner";

const ETHIOPIAN_MONTHS = [
  "Meskerem",
  "Tikimt",
  "Hidar",
  "Tahsas",
  "Tir",
  "Yekatit",
  "Megabit",
  "Miazia",
  "Ginbot",
  "Sene",
  "Hamle",
  "Nehase",
  "Pagume",
];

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

/* =========================================================
   DATE HELPERS
   ========================================================= */

function getDayOfYear(date = new Date()) {
  const { t } = useLanguage();
  const start = new Date(
    date.getFullYear(),
    0,
    1
  );

  const diff =
    Math.floor(
      (date - start) /
        (1000 * 60 * 60 * 24)
    ) + 1;

  return Math.min(
    Math.max(diff, 1),
    365
  );
}

function getEthiopianDate(dayNumber) {
  let remaining = dayNumber;

  for (
    let i = 0;
    i < MONTH_LENGTHS.length;
    i++
  ) {
    if (remaining <= MONTH_LENGTHS[i]) {
      return {
        day: remaining,
        month: ETHIOPIAN_MONTHS[i],
        monthIndex: i,
      };
    }

    remaining -= MONTH_LENGTHS[i];
  }

  return {
    day: 5,
    month: "Pagume",
    monthIndex: 12,
  };
}

function getTomorrowDay(dayNumber) {
  return dayNumber >= 365
    ? 1
    : dayNumber + 1;
}

function getYesterdayDay(dayNumber) {
  return dayNumber <= 1
    ? 365
    : dayNumber - 1;
}

/* =========================================================
   ID
   ========================================================= */

function createId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

/* =========================================================
   EMPTY PLAN
   ========================================================= */

function createEmptyPlan() {
  const now = new Date().toISOString();

  return {
    id: createId(),

    title: "Untitled Plan",

    startTime: "",

    endTime: "",

    location: "",

    priority: "Medium",

    notes: "",

    tasks: [],

    habits: [],

    completed: false,

    createdAt: now,

    updatedAt: now,
  };
}

/* =========================================================
   EMPTY DAY
   ========================================================= */

function createEmptyDay() {
  return {
    plans: [],
  };
}

/* =========================================================
   NORMALIZE PLAN
   ========================================================= */

function normalizePlan(plan) {
  if (!plan || typeof plan !== "object") {
    return createEmptyPlan();
  }

  const defaultPlan = createEmptyPlan();

  return {
    ...defaultPlan,

    ...plan,

    id: plan.id || createId(),

    title:
      typeof plan.title === "string"
        ? plan.title
        : "Untitled Plan",

    /*
     * Backward compatibility with
     * the old "time" property.
     */
    startTime:
      plan.startTime ||
      plan.time ||
      "",

    endTime:
      plan.endTime || "",

    location:
      typeof plan.location === "string"
        ? plan.location
        : "",

    priority:
      plan.priority || "Medium",

    notes:
      typeof plan.notes === "string"
        ? plan.notes
        : "",

    tasks: Array.isArray(plan.tasks)
      ? plan.tasks
      : [],

    habits: Array.isArray(plan.habits)
      ? plan.habits
      : [],

    completed: Boolean(plan.completed),

    createdAt:
      plan.createdAt ||
      new Date().toISOString(),

    updatedAt:
      plan.updatedAt ||
      new Date().toISOString(),
  };
}

/* =========================================================
   NORMALIZE STORAGE
   ========================================================= */

function normalizeData(data) {
  if (!data || typeof data !== "object") {
    return {};
  }

  const normalized = {};

  Object.entries(data).forEach(
    ([dayNumber, dayData]) => {
      normalized[dayNumber] = {
        plans: Array.isArray(
          dayData?.plans
        )
          ? dayData.plans.map(
              normalizePlan
            )
          : [],
      };
    }
  );

  return normalized;
}

/* =========================================================
   TIME FORMAT
   ========================================================= */

function formatTime(time) {
  if (!time) {
    return "";
  }

  const [hourString, minute] =
    time.split(":");

  let hour = Number(hourString);

  if (Number.isNaN(hour)) {
    return time;
  }

  const suffix =
    hour >= 12 ? "PM" : "AM";

  hour = hour % 12;

  if (hour === 0) {
    hour = 12;
  }

  return `${hour}:${minute} ${suffix}`;
}

/* =========================================================
   TIME RANGE
   ========================================================= */

function getTimeRange(plan) {
  const start = formatTime(
    plan.startTime
  );

  const end = formatTime(
    plan.endTime
  );

  if (start && end) {
    return `${start} → ${end}`;
  }

  if (start) {
    return `${start} →`;
  }

  if (end) {
    return `→ ${end}`;
  }

  return "No time scheduled";
}

/* =========================================================
   DAILY PLANNER
   ========================================================= */

export default function DailyPlanner() {
  const todayNumber = useMemo(
    () => getDayOfYear(),
    []
  );

  const tomorrowNumber = useMemo(
    () =>
      getTomorrowDay(todayNumber),
    [todayNumber]
  );

  /*
   * After 6 PM, the main button
   * becomes "Go to Tomorrow".
   */
  const currentHour =
    new Date().getHours();

  const isNightTime =
    currentHour >= 18;

  /* =======================================================
     STORAGE
     ======================================================= */

  const [plannerData, setPlannerData] =
    useState(() => {
      try {
        const saved =
          localStorage.getItem(
            STORAGE_KEY
          );

        if (!saved) {
          return {};
        }

        return normalizeData(
          JSON.parse(saved)
        );
      } catch (error) {
        console.error(
          "Failed to load planner:",
          error
        );

        return {};
      }
    });

  /* =======================================================
     MODAL STATE
     ======================================================= */

  const [selectedDay, setSelectedDay] =
    useState(null);

  const [selectedPlanId, setSelectedPlanId] =
    useState(null);

  const [taskInput, setTaskInput] =
    useState("");

  const [habitInput, setHabitInput] =
    useState("");

  /* =======================================================
     SAVE EVERYTHING
     ======================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(plannerData)
      );
    } catch (error) {
      console.error(
        "Failed to save planner:",
        error
      );
    }
  }, [plannerData]);

  /* =======================================================
     CURRENT DAY
     ======================================================= */

  const currentDayData = useMemo(() => {
    if (selectedDay === null) {
      return createEmptyDay();
    }

    return (
      plannerData[selectedDay] ||
      createEmptyDay()
    );
  }, [
    plannerData,
    selectedDay,
  ]);

  const plans =
    currentDayData.plans || [];

  /* =======================================================
     SELECTED PLAN
     ======================================================= */

  const selectedPlan = useMemo(() => {
    if (!selectedPlanId) {
      return null;
    }

    return (
      plans.find(
        (plan) =>
          plan.id === selectedPlanId
      ) || null
    );
  }, [
    plans,
    selectedPlanId,
  ]);

  /* =======================================================
     DAY TYPE
     ======================================================= */

  function getDayType(dayNumber) {
    if (
      dayNumber === todayNumber
    ) {
      return "TODAY";
    }

    if (
      dayNumber ===
      tomorrowNumber
    ) {
      return "TOMORROW";
    }

    return `DAY ${dayNumber}`;
  }

  /* =======================================================
     OPEN DAY
     ======================================================= */

  function openDay(dayNumber) {
    setSelectedDay(dayNumber);

    const dayPlans =
      plannerData[dayNumber]?.plans ||
      [];

    setSelectedPlanId(
      dayPlans.length
        ? dayPlans[0].id
        : null
    );

    setTaskInput("");

    setHabitInput("");
  }

  /* =======================================================
     CLOSE MODAL
     ======================================================= */

  function closeModal() {
    setSelectedDay(null);

    setSelectedPlanId(null);

    setTaskInput("");

    setHabitInput("");
  }

  /* =======================================================
     TODAY
     ======================================================= */

  function goToToday() {
    openDay(todayNumber);
  }

  /* =======================================================
     TOMORROW
     ======================================================= */

  function goToTomorrow() {
    openDay(tomorrowNumber);
  }

  /* =======================================================
     MAIN NAVIGATION
     ======================================================= */

  function handleMainNavigation() {
    if (isNightTime) {
      goToTomorrow();
    } else {
      goToToday();
    }
  }

  /* =======================================================
     ADD PLAN
     ======================================================= */

  function addPlan() {
    if (selectedDay === null) {
      return;
    }

    const newPlan =
      createEmptyPlan();

    setPlannerData((previous) => {
      const existing =
        previous[selectedDay] ||
        createEmptyDay();

      return {
        ...previous,

        [selectedDay]: {
          ...existing,

          plans: [
            ...(existing.plans || []),
            newPlan,
          ],
        },
      };
    });

    setSelectedPlanId(
      newPlan.id
    );
  }

  /* =======================================================
     UPDATE PLAN
     ======================================================= */

  function updatePlan(
    field,
    value
  ) {
    if (
      selectedDay === null ||
      !selectedPlanId
    ) {
      return;
    }

    setPlannerData((previous) => {
      const day =
        previous[selectedDay] ||
        createEmptyDay();

      const updatedPlans = (
        day.plans || []
      ).map((plan) => {
        if (
          plan.id !==
          selectedPlanId
        ) {
          return plan;
        }

        return {
          ...plan,

          [field]: value,

          updatedAt:
            new Date().toISOString(),
        };
      });

      return {
        ...previous,

        [selectedDay]: {
          ...day,

          plans: updatedPlans,
        },
      };
    });
  }

  /* =======================================================
     SAVE PLAN
     ======================================================= */

  function savePlan() {
    if (
      selectedDay === null ||
      !selectedPlanId
    ) {
      return;
    }

    setPlannerData((previous) => {
      const day =
        previous[selectedDay] ||
        createEmptyDay();

      const updatedPlans = (
        day.plans || []
      ).map((plan) => {
        if (
          plan.id !==
          selectedPlanId
        ) {
          return plan;
        }

        return {
          ...plan,

          updatedAt:
            new Date().toISOString(),
        };
      });

      const updatedData = {
        ...previous,

        [selectedDay]: {
          ...day,

          plans: updatedPlans,
        },
      };

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(
            updatedData
          )
        );
      } catch (error) {
        console.error(
          "Save failed:",
          error
        );
      }

      return updatedData;
    });
  }

  /* =======================================================
     DELETE PLAN
     ======================================================= */

  function deletePlan(planId) {
    if (selectedDay === null) {
      return;
    }

    const remainingPlans =
      plans.filter(
        (plan) =>
          plan.id !== planId
      );

    setPlannerData((previous) => {
      const day =
        previous[selectedDay] ||
        createEmptyDay();

      return {
        ...previous,

        [selectedDay]: {
          ...day,

          plans: (
            day.plans || []
          ).filter(
            (plan) =>
              plan.id !== planId
          ),
        },
      };
    });

    if (
      selectedPlanId ===
      planId
    ) {
      setSelectedPlanId(
        remainingPlans.length
          ? remainingPlans[0].id
          : null
      );
    }
  }

  /* =======================================================
     ADD TASK
     ======================================================= */

  function addTask() {
    const text =
      taskInput.trim();

    if (
      !text ||
      !selectedPlan
    ) {
      return;
    }

    const task = {
      id: createId(),

      text,

      completed: false,
    };

    updatePlan("tasks", [
      ...(selectedPlan.tasks ||
        []),
      task,
    ]);

    setTaskInput("");
  }

  /* =======================================================
     ADD HABIT
     ======================================================= */

  function addHabit() {
    const text =
      habitInput.trim();

    if (
      !text ||
      !selectedPlan
    ) {
      return;
    }

    const habit = {
      id: createId(),

      text,

      completed: false,
    };

    updatePlan("habits", [
      ...(selectedPlan.habits ||
        []),
      habit,
    ]);

    setHabitInput("");
  }

  /* =======================================================
     TOGGLE TASK / HABIT
     ======================================================= */

  function toggleItem(
    type,
    itemId
  ) {
    if (!selectedPlan) {
      return;
    }

    const updatedItems = (
      selectedPlan[type] ||
      []
    ).map((item) => {
      if (
        item.id !== itemId
      ) {
        return item;
      }

      return {
        ...item,

        completed:
          !item.completed,
      };
    });

    updatePlan(
      type,
      updatedItems
    );
  }

  /* =======================================================
     DELETE TASK / HABIT
     ======================================================= */

  function deleteItem(
    type,
    itemId
  ) {
    if (!selectedPlan) {
      return;
    }

    const updatedItems = (
      selectedPlan[type] ||
      []
    ).filter(
      (item) =>
        item.id !== itemId
    );

    updatePlan(
      type,
      updatedItems
    );
  }

  /* =======================================================
     COMPLETE PLAN
     ======================================================= */

  function togglePlanCompleted() {
    if (!selectedPlan) {
      return;
    }

    updatePlan(
      "completed",
      !selectedPlan.completed
    );
  }

  /* =======================================================
     YEAR DAYS
     ======================================================= */

  const yearDays = useMemo(() => {
    return Array.from(
      {
        length: 365,
      },
      (_, index) =>
        index + 1
    );
  }, []);

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="daily-planner-page">

      {/* =================================================
          PAGE HEADER
          ================================================= */}

      <header className="page-header">

        <p className="eyebrow">
          LIFE GROWTH PLANNER
        </p>

        <h1>
          Daily Planner
        </h1>

        <p className="dashboard-subtitle">
          Plan your days, organize your
          tasks, build habits, and track
          your progress.
        </p>

        <div className="quick-day-actions">

          <button
            className="today-jump-button"
            onClick={
              handleMainNavigation
            }
          >
            <span className="today-button-dot" />

            {isNightTime
              ? "Go to Tomorrow"
              : "Go to Today"}
          </button>

          <button
            className="secondary-day-button"
            onClick={
              goToToday
            }
          >
            Today
          </button>

          <button
            className="secondary-day-button"
            onClick={
              goToTomorrow
            }
          >
            Tomorrow
          </button>

        </div>

        {isNightTime && (
          <div className="tomorrow-planning-notice">

            <span>
              🌙
            </span>

            <div>

              <strong>
                Tomorrow planning mode
              </strong>

              <p>
                It is evening. Plan your
                tomorrow now.
              </p>

            </div>

          </div>
        )}

      </header>

      {/* =================================================
          YEAR PLANNER
          ================================================= */}

      <main className="dashboard-card large-card">

        <div className="section-header">

          <h2>
            Year Planner
          </h2>

          <span>
            365 Days
          </span>

        </div>

        <div className="today-info-bar">

          <span className="today-live-dot" />

          <div>

            <strong>
              Today
            </strong>

            <span>
              Day {todayNumber} ·{" "}
              {
                getEthiopianDate(
                  todayNumber
                ).day
              }{" "}
              {
                getEthiopianDate(
                  todayNumber
                ).month
              }
            </span>

          </div>

        </div>

        <div className="year-tracker">

          {ETHIOPIAN_MONTHS.map(
            (
              month,
              monthIndex
            ) => {

              const monthStart =
                MONTH_LENGTHS
                  .slice(
                    0,
                    monthIndex
                  )
                  .reduce(
                    (
                      sum,
                      value
                    ) =>
                      sum + value,
                    0
                  ) + 1;

              const monthDays =
                MONTH_LENGTHS[
                  monthIndex
                ];

              const days =
                Array.from(
                  {
                    length:
                      monthDays,
                  },
                  (_, index) =>
                    monthStart +
                    index
                );

              return (
                <section
                  className="month-section"
                  key={month}
                >

                  <div className="month-title">

                    <div>

                      <h3>
                        {month}
                      </h3>

                      <span>
                        {monthDays} days
                      </span>

                    </div>

                  </div>

                  <div className="days-grid">

                    {days.map(
                      (
                        dayNumber
                      ) => {

                        const day =
                          plannerData[
                            dayNumber
                          ];

                        const dayPlans =
                          day?.plans ||
                          [];

                        const hasData =
                          dayPlans.length >
                          0;

                        const totalItems =
                          dayPlans.reduce(
                            (
                              sum,
                              plan
                            ) =>
                              sum +
                              (
                                plan.tasks ||
                                []
                              ).length +
                              (
                                plan.habits ||
                                []
                              ).length,
                            0
                          );

                        const completedItems =
                          dayPlans.reduce(
                            (
                              sum,
                              plan
                            ) =>
                              sum +
                              (
                                plan.tasks ||
                                []
                              ).filter(
                                (
                                  item
                                ) =>
                                  item.completed
                              ).length +
                              (
                                plan.habits ||
                                []
                              ).filter(
                                (
                                  item
                                ) =>
                                  item.completed
                              ).length,
                            0
                          );

                        const isToday =
                          dayNumber ===
                          todayNumber;

                        const isTomorrow =
                          dayNumber ===
                          tomorrowNumber;

                        const isSelected =
                          dayNumber ===
                          selectedDay;

                        const completed =
                          totalItems >
                            0 &&
                          completedItems ===
                            totalItems;

                        return (
                          <button
                            key={
                              dayNumber
                            }
                            className={[
                              "day-box",

                              hasData
                                ? "has-data"
                                : "",

                              isToday
                                ? "today-day"
                                : "",

                              isTomorrow
                                ? "tomorrow-day"
                                : "",

                              isSelected
                                ? "selected"
                                : "",

                              completed
                                ? "day-completed"
                                : "",
                            ]
                              .filter(
                                Boolean
                              )
                              .join(
                                " "
                              )}
                            onClick={() =>
                              openDay(
                                dayNumber
                              )
                            }
                          >

                            {isToday && (
                              <span className="today-badge">
                                TODAY
                              </span>
                            )}

                            {!isToday &&
                              isTomorrow && (
                                <span className="tomorrow-badge">
                                  TOMORROW
                                </span>
                              )}

                            <strong>
                              {
                                getEthiopianDate(
                                  dayNumber
                                ).day
                              }
                            </strong>

                            <small>
                              {
                                getEthiopianDate(
                                  dayNumber
                                ).month
                              }
                            </small>

                            {hasData && (
                              <span className="day-indicators">

                                <span className="task-dot">
                                  {
                                    dayPlans.length
                                  }
                                </span>

                              </span>
                            )}

                            {totalItems >
                              0 && (
                              <span className="day-progress">
                                {
                                  completedItems
                                }
                                /
                                {
                                  totalItems
                                }
                              </span>
                            )}

                          </button>
                        );
                      }
                    )}

                  </div>

                </section>
              );
            }
          )}

        </div>

      </main>

      {/* =================================================
          MODAL
          ================================================= */}

      {selectedDay !== null && (

        <div className="day-modal-overlay">

          <div className="day-modal">

            {/* ===========================================
                HEADER
                =========================================== */}

            <header className="day-modal-header">

              <div>

                <div className="modal-day-label">

                  <p className="eyebrow">

                    {getDayType(
                      selectedDay
                    )}

                  </p>

                  {selectedDay ===
                    todayNumber && (
                    <span className="modal-today-badge">
                      TODAY
                    </span>
                  )}

                  {selectedDay ===
                    tomorrowNumber &&
                    selectedDay !==
                      todayNumber && (
                    <span className="modal-tomorrow-badge">
                      TOMORROW
                    </span>
                  )}

                </div>

                <h2>

                  {
                    getEthiopianDate(
                      selectedDay
                    ).day
                  }{" "}

                  {
                    getEthiopianDate(
                      selectedDay
                    ).month
                  }

                </h2>

                <p>
                  {plans.length}{" "}
                  {plans.length ===
                  1
                    ? "plan"
                    : "plans"}{" "}
                  scheduled.
                </p>

              </div>

              <button
                className="modal-close-button"
                onClick={
                  closeModal
                }
                aria-label="Close"
              >
                ×
              </button>

            </header>

            {/* ===========================================
                DAY NAVIGATION
                =========================================== */}

            <div className="modal-day-navigation">

              <button
                onClick={() =>
                  openDay(
                    getYesterdayDay(
                      selectedDay
                    )
                  )
                }
              >
                ← Previous Day
              </button>

              <button
                onClick={
                  goToToday
                }
              >
                Today
              </button>

              <button
                onClick={
                  goToTomorrow
                }
              >
                Tomorrow →
              </button>

            </div>

            {/* ===========================================
                PLANS
                =========================================== */}

            <section className="plans-overview">

              <div className="plans-overview-header">

                <div>

                  <p className="eyebrow">
                    DAILY PLANS
                  </p>

                  <h3>
                    {plans.length}{" "}
                    {plans.length ===
                    1
                      ? "Plan"
                      : "Plans"}
                  </h3>

                </div>

                <button
                  className="add-plan-button"
                  onClick={
                    addPlan
                  }
                >
                  + Add Plan
                </button>

              </div>

              {plans.length ===
              0 ? (

                <div className="plans-empty-state">

                  <div className="plans-empty-icon">
                    +
                  </div>

                  <h3>
                    No plan for this day
                  </h3>

                  <p>
                    Create your first
                    daily plan.
                  </p>

                </div>

              ) : (

                <div className="plans-list">

                  {plans.map(
                    (
                      plan,
                      index
                    ) => (

                      <div
                        className={[
                          "plan-card",

                          selectedPlanId ===
                          plan.id
                            ? "active"
                            : "",
                        ]
                          .filter(
                            Boolean
                          )
                          .join(
                            " "
                          )}
                        key={
                          plan.id
                        }
                      >

                        <button
                          className="plan-card-main"
                          onClick={() =>
                            setSelectedPlanId(
                              plan.id
                            )
                          }
                        >

                          <span className="plan-number">
                            {index +
                              1}
                          </span>

                          <div className="plan-card-content">

                            <div className="plan-card-title-row">

                              <h4>
                                {plan.title ||
                                  "Untitled Plan"}
                              </h4>

                              <span className="plan-progress-badge">
                                {plan.completed
                                  ? "Done"
                                  : "Active"}
                              </span>

                            </div>

                            <span className="plan-card-time">

                              🕐{" "}
                              {getTimeRange(
                                plan
                              )}

                            </span>

                            <span className="plan-card-meta">

                              ✓{" "}
                              {
                                (
                                  plan.tasks ||
                                  []
                                ).length
                              }{" "}
                              tasks

                              {"  "}

                              ↻{" "}
                              {
                                (
                                  plan.habits ||
                                  []
                                ).length
                              }{" "}
                              habits

                            </span>

                          </div>

                        </button>

                        <button
                          className="plan-delete-button"
                          onClick={() =>
                            deletePlan(
                              plan.id
                            )
                          }
                          aria-label="Delete plan"
                        >
                          ×
                        </button>

                      </div>
                    )
                  )}

                </div>

              )}

            </section>

            {/* ===========================================
                SCROLLABLE BODY
                =========================================== */}

            <div className="day-modal-body">

              {!selectedPlan ? (

                <div className="no-plan-details">

                  <div className="no-plan-icon">
                    +
                  </div>

                  <h3>
                    Select or create a
                    plan
                  </h3>

                  <p>
                    Click “Add Plan”
                    above to create
                    the details for
                    this day.
                  </p>

                  <button
                    className="primary-button"
                    onClick={
                      addPlan
                    }
                  >
                    + Create Plan
                  </button>

                </div>

              ) : (

                <>

                  {/* ====================================
                      PLAN DETAILS
                      ==================================== */}

                  <section className="planner-section">

                    <div className="planner-section-heading">

                      <div className="section-icon">
                        📝
                      </div>

                      <div>

                        <h3>
                          Plan Details
                        </h3>

                        <p>
                          Define what this
                          specific plan is
                          about.
                        </p>

                      </div>

                    </div>

                    <div className="planner-form-grid">

                      {/* TITLE */}

                      <div className="form-group full-width">

                        <label>
                          Plan Title
                        </label>

                        <input
                          value={
                            selectedPlan.title
                          }
                          onChange={(
                            event
                          ) =>
                            updatePlan(
                              "title",
                              event
                                .target
                                .value
                            )
                          }
                          placeholder="e.g. Deep Work Session"
                        />

                      </div>

                      {/* START TIME */}

                      <div className="form-group">

                        <label>
                          Start Time
                        </label>

                        <input
                          type="time"
                          value={
                            selectedPlan.startTime ||
                            ""
                          }
                          onChange={(
                            event
                          ) =>
                            updatePlan(
                              "startTime",
                              event
                                .target
                                .value
                            )
                          }
                        />

                        {selectedPlan.startTime && (
                          <small className="time-preview">
                            Starts at{" "}
                            {formatTime(
                              selectedPlan.startTime
                            )}
                          </small>
                        )}

                      </div>

                      {/* FINISH TIME */}

                      <div className="form-group">

                        <label>
                          Finish Time
                        </label>

                        <input
                          type="time"
                          value={
                            selectedPlan.endTime ||
                            ""
                          }
                          onChange={(
                            event
                          ) =>
                            updatePlan(
                              "endTime",
                              event
                                .target
                                .value
                            )
                          }
                        />

                        {selectedPlan.endTime && (
                          <small className="time-preview">
                            Finishes at{" "}
                            {formatTime(
                              selectedPlan.endTime
                            )}
                          </small>
                        )}

                      </div>

                      {/* PRIORITY */}

                      <div className="form-group">

                        <label>
                          Priority
                        </label>

                        <select
                          value={
                            selectedPlan.priority
                          }
                          onChange={(
                            event
                          ) =>
                            updatePlan(
                              "priority",
                              event
                                .target
                                .value
                            )
                          }
                        >

                          <option>
                            Low
                          </option>

                          <option>
                            Medium
                          </option>

                          <option>
                            High
                          </option>

                          <option>
                            Critical
                          </option>

                        </select>

                      </div>

                      {/* LOCATION */}

                      <div className="form-group">

                        <label>
                          Location
                        </label>

                        <input
                          value={
                            selectedPlan.location
                          }
                          onChange={(
                            event
                          ) =>
                            updatePlan(
                              "location",
                              event
                                .target
                                .value
                            )
                          }
                          placeholder="e.g. Library, Home, Office"
                        />

                      </div>

                      {/* NOTES */}

                      <div className="form-group full-width">

                        <label>
                          Plan Notes
                        </label>

                        <textarea
                          value={
                            selectedPlan.notes
                          }
                          onChange={(
                            event
                          ) =>
                            updatePlan(
                              "notes",
                              event
                                .target
                                .value
                            )
                          }
                          placeholder="Write everything you want to accomplish..."
                        />

                      </div>

                    </div>

                    {/* TIME SUMMARY */}

                    {(selectedPlan.startTime ||
                      selectedPlan.endTime) && (

                      <div className="plan-time-summary">

                        <span>
                          🕐 Scheduled time
                        </span>

                        <strong>
                          {getTimeRange(
                            selectedPlan
                          )}
                        </strong>

                      </div>

                    )}

                    <button
                      className="primary-button save-plan-button"
                      onClick={
                        savePlan
                      }
                    >
                      ✓ Save Plan
                    </button>

                  </section>

                  {/* ====================================
                      TASKS
                      ==================================== */}

                  <section className="planner-section">

                    <div className="planner-section-heading">

                      <div className="section-icon task-icon">
                        ✓
                      </div>

                      <div>

                        <div className="heading-with-count">

                          <h3>
                            Tasks
                          </h3>

                          <span>
                            {
                              (
                                selectedPlan.tasks ||
                                []
                              ).length
                            }
                          </span>

                        </div>

                        <p>
                          Specific actions you
                          need to complete.
                        </p>

                      </div>

                    </div>

                    <div className="item-add-row">

                      <input
                        value={
                          taskInput
                        }
                        onChange={(
                          event
                        ) =>
                          setTaskInput(
                            event
                              .target
                              .value
                          )
                        }
                        onKeyDown={(
                          event
                        ) => {
                          if (
                            event.key ===
                            "Enter"
                          ) {
                            addTask();
                          }
                        }}
                        placeholder="Add a task..."
                      />

                      <button
                        className="add-button"
                        onClick={
                          addTask
                        }
                      >
                        + Add
                      </button>

                    </div>

                    <div className="modal-item-list">

                      {(
                        selectedPlan.tasks ||
                        []
                      ).length ===
                      0 ? (

                        <div className="modal-empty">
                          No tasks added
                          yet.
                        </div>

                      ) : (

                        selectedPlan.tasks.map(
                          (
                            task
                          ) => (

                            <div
                              className={[
                                "modal-item",
                                task.completed
                                  ? "completed"
                                  : "",
                              ]
                                .filter(
                                  Boolean
                                )
                                .join(
                                  " "
                                )}
                              key={
                                task.id
                              }
                            >

                              <button
                                className={[
                                  "modal-check",
                                  task.completed
                                    ? "checked"
                                    : "",
                                ]
                                  .filter(
                                    Boolean
                                  )
                                  .join(
                                    " "
                                  )}
                                onClick={() =>
                                  toggleItem(
                                    "tasks",
                                    task.id
                                  )
                                }
                              >
                                {task.completed
                                  ? "✓"
                                  : ""}
                              </button>

                              <span>
                                {
                                  task.text
                                }
                              </span>

                              <button
                                className="modal-delete"
                                onClick={() =>
                                  deleteItem(
                                    "tasks",
                                    task.id
                                  )
                                }
                              >
                                ×
                              </button>

                            </div>
                          )
                        )

                      )}

                    </div>

                  </section>

                  {/* ====================================
                      HABITS
                      ==================================== */}

                  <section className="planner-section">

                    <div className="planner-section-heading">

                      <div className="section-icon habit-icon">
                        ↻
                      </div>

                      <div>

                        <div className="heading-with-count">

                          <h3>
                            Habits
                          </h3>

                          <span>
                            {
                              (
                                selectedPlan.habits ||
                                []
                              ).length
                            }
                          </span>

                        </div>

                        <p>
                          Small actions you
                          want to practice
                          consistently.
                        </p>

                      </div>

                    </div>

                    <div className="item-add-row">

                      <input
                        value={
                          habitInput
                        }
                        onChange={(
                          event
                        ) =>
                          setHabitInput(
                            event
                              .target
                              .value
                          )
                        }
                        onKeyDown={(
                          event
                        ) => {
                          if (
                            event.key ===
                            "Enter"
                          ) {
                            addHabit();
                          }
                        }}
                        placeholder="Add a habit..."
                      />

                      <button
                        className="add-button"
                        onClick={
                          addHabit
                        }
                      >
                        + Add
                      </button>

                    </div>

                    <div className="modal-item-list">

                      {(
                        selectedPlan.habits ||
                        []
                      ).length ===
                      0 ? (

                        <div className="modal-empty">
                          No habits added
                          yet.
                        </div>

                      ) : (

                        selectedPlan.habits.map(
                          (
                            habit
                          ) => (

                            <div
                              className={[
                                "modal-item",
                                habit.completed
                                  ? "completed"
                                  : "",
                              ]
                                .filter(
                                  Boolean
                                )
                                .join(
                                  " "
                                )}
                              key={
                                habit.id
                              }
                            >

                              <button
                                className={[
                                  "modal-check",
                                  habit.completed
                                    ? "checked"
                                    : "",
                                ]
                                  .filter(
                                    Boolean
                                  )
                                  .join(
                                    " "
                                  )}
                                onClick={() =>
                                  toggleItem(
                                    "habits",
                                    habit.id
                                  )
                                }
                              >
                                {habit.completed
                                  ? "✓"
                                  : ""}
                              </button>

                              <span>
                                {
                                  habit.text
                                }
                              </span>

                              <button
                                className="modal-delete"
                                onClick={() =>
                                  deleteItem(
                                    "habits",
                                    habit.id
                                  )
                                }
                              >
                                ×
                              </button>

                            </div>
                          )
                        )

                      )}

                    </div>

                  </section>

                </>

              )}

            </div>

            {/* ===========================================
                FOOTER
                =========================================== */}

            <footer className="day-modal-footer">

              {selectedPlan ? (

                <>

                  <button
                    className="danger-button"
                    onClick={() =>
                      deletePlan(
                        selectedPlan.id
                      )
                    }
                  >
                    Delete Plan
                  </button>

                  <div className="footer-right">

                    <button
                      className="done-button"
                      onClick={
                        togglePlanCompleted
                      }
                    >
                      {selectedPlan.completed
                        ? "↶ Mark Active"
                        : "✓ Mark Complete"}
                    </button>

                    <button
                      className="primary-button"
                      onClick={
                        savePlan
                      }
                    >
                      Save
                    </button>

                  </div>

                </>

              ) : (

                <button
                  className="primary-button"
                  onClick={
                    addPlan
                  }
                >
                  + Create Plan
                </button>

              )}

            </footer>

          </div>

        </div>

      )}

    </div>
  );
}