import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useGoals } from "../hooks/useGoals";
import { useLanguage } from "../context/LanguageContext";
import "./Reviews.css";

/* =========================================================
   STORAGE KEYS
========================================================= */

const DAILY_PLANNER_KEY = "lifeGrowth_dailyPlanner";
const FINANCE_KEY = "lifeGrowth_finance_transactions";
const REFLECTION_KEY = "lifeGrowth_reviews_reflection";

/* =========================================================
   HELPERS
========================================================= */

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) {
      return fallback;
    }

    const parsed = JSON.parse(saved);

    return parsed ?? fallback;
  } catch (error) {
    console.error(`Failed to read ${key}:`, error);
    return fallback;
  }
}

function safeNumber(value) {
  const number = Number(value);

  return Number.isFinite(number) ? number : 0;
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeNumber(value));
}

/* =========================================================
   REVIEWS
========================================================= */

function Reviews() {
  /* =======================================================
     LANGUAGE
  ======================================================= */

  const { t } = useLanguage();

  /* =======================================================
     STATE
  ======================================================= */

  const [reviewPeriod, setReviewPeriod] = useState("week");

  const [reflection, setReflection] = useState(() => {
    return readStorage(REFLECTION_KEY, "");
  });

  /* =======================================================
     GOALS
  ======================================================= */

  const goalData = useGoals();

  const goals = Array.isArray(goalData?.goals)
    ? goalData.goals
    : [];

  /* =======================================================
     DAILY PLANNER DATA
  ======================================================= */

  const plannerData = useMemo(() => {
    return readStorage(DAILY_PLANNER_KEY, {});
  }, []);

  /* =======================================================
     FINANCE DATA
  ======================================================= */

  const transactions = useMemo(() => {
    const data = readStorage(FINANCE_KEY, []);

    return Array.isArray(data) ? data : [];
  }, []);

  /* =======================================================
     GOAL STATISTICS
  ======================================================= */

  const goalStats = useMemo(() => {
    const total = goals.length;

    const completed = goals.filter(
      (goal) =>
        goal?.status === "Completed" ||
        goal?.status === "completed" ||
        safeNumber(goal?.progress) >= 100
    ).length;

    const active = goals.filter(
      (goal) =>
        goal?.status !== "Completed" &&
        goal?.status !== "completed" &&
        safeNumber(goal?.progress) < 100
    ).length;

    const progress =
      total > 0
        ? Math.round(
            goals.reduce(
              (sum, goal) =>
                sum +
                Math.min(
                  Math.max(
                    safeNumber(goal?.progress),
                    0
                  ),
                  100
                ),
              0
            ) / total
          )
        : 0;

    return {
      total,
      completed,
      active,
      progress,
    };
  }, [goals]);

  /* =======================================================
     PLANNER STATISTICS
  ======================================================= */

  const plannerStats = useMemo(() => {
    let totalPlans = 0;
    let completedPlans = 0;

    const processDay = (day) => {
      const plans = Array.isArray(day?.plans)
        ? day.plans
        : [];

      totalPlans += plans.length;

      completedPlans += plans.filter(
        (plan) =>
          plan?.completed === true ||
          plan?.status === "Completed" ||
          plan?.status === "completed"
      ).length;
    };

    if (Array.isArray(plannerData)) {
      plannerData.forEach(processDay);
    } else if (
      plannerData &&
      typeof plannerData === "object"
    ) {
      /*
        Supports:

        {
          days: [...]
        }

        and:

        {
          "1": {...},
          "2": {...}
        }
      */

      if (Array.isArray(plannerData.days)) {
        plannerData.days.forEach(processDay);
      } else if (Array.isArray(plannerData.data)) {
        plannerData.data.forEach(processDay);
      } else {
        Object.values(plannerData).forEach(
          processDay
        );
      }
    }

    const completion =
      totalPlans > 0
        ? Math.round(
            (completedPlans / totalPlans) * 100
          )
        : 0;

    return {
      totalPlans,
      completedPlans,
      completion,
    };
  }, [plannerData]);

  /* =======================================================
     FINANCE STATISTICS
  ======================================================= */

  const financeStats = useMemo(() => {
    let income = 0;
    let expenses = 0;

    transactions.forEach((transaction) => {
      const amount = Math.abs(
        safeNumber(transaction?.amount)
      );

      const type = String(
        transaction?.type || ""
      ).toLowerCase();

      if (type === "income") {
        income += amount;
      }

      if (
        type === "expense" ||
        type === "expenses"
      ) {
        expenses += amount;
      }
    });

    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  /* =======================================================
     OVERALL SCORE
  ======================================================= */

  const overallScore = useMemo(() => {
    const goalScore = goalStats.progress;

    const plannerScore = plannerStats.completion;

    /*
      Financial score:
      - Positive balance gives positive score.
      - Negative balance becomes 0.
      - Maximum = 100.
    */

    const financeScore =
      financeStats.income > 0
        ? Math.max(
            0,
            Math.min(
              Math.round(
                (financeStats.balance /
                  financeStats.income) *
                  100
              ),
              100
            )
          )
        : 0;

    return Math.max(
      0,
      Math.min(
        Math.round(
          goalScore * 0.5 +
            plannerScore * 0.3 +
            financeScore * 0.2
        ),
        100
      )
    );
  }, [
    goalStats,
    plannerStats,
    financeStats,
  ]);

  /* =======================================================
     SAVE REFLECTION
  ======================================================= */

  const saveReflection = () => {
    try {
      localStorage.setItem(
        REFLECTION_KEY,
        reflection
      );

      window.dispatchEvent(
        new Event("reviewsDataUpdated")
      );
    } catch (error) {
      console.error(
        "Failed to save reflection:",
        error
      );
    }
  };

  /* =======================================================
     PERIOD TEXT
  ======================================================= */

  const periodLabel =
    reviewPeriod === "week"
      ? t("reviews.period.week")
      : reviewPeriod === "month"
      ? t("reviews.period.month")
      : t("reviews.period.year");

  /* =======================================================
     DATE
  ======================================================= */

  const today = new Date();

  const formattedDate =
    today.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="page reviews-page">

      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="page-header">

        <div>

          <p className="eyebrow">
            {t("reviews.header.eyebrow")}
          </p>

          <h1>
            {t("reviews.header.title")}
          </h1>

          <p className="dashboard-subtitle">
            {t("reviews.header.subtitle")}
          </p>

        </div>

        {/* PERIOD SELECTOR */}

        <div className="review-period-selector">

          <button
            type="button"
            className={
              reviewPeriod === "week"
                ? "active"
                : ""
            }
            onClick={() =>
              setReviewPeriod("week")
            }
          >
            {t("reviews.period.weekShort")}
          </button>

          <button
            type="button"
            className={
              reviewPeriod === "month"
                ? "active"
                : ""
            }
            onClick={() =>
              setReviewPeriod("month")
            }
          >
            {t("reviews.period.monthShort")}
          </button>

          <button
            type="button"
            className={
              reviewPeriod === "year"
                ? "active"
                : ""
            }
            onClick={() =>
              setReviewPeriod("year")
            }
          >
            {t("reviews.period.yearShort")}
          </button>

        </div>

      </div>

      {/* ===================================================
          REVIEW INTRO
      =================================================== */}

      <section className="dashboard-card large-card">

        <div className="review-intro">

          <div className="review-intro-icon">
            ✦
          </div>

          <div>

            <p className="eyebrow">
              {periodLabel}
            </p>

            <h2>
              {t("reviews.intro.title")}
            </h2>

            <p>
              {t("reviews.intro.description")}
            </p>

          </div>

        </div>

      </section>

      {/* ===================================================
          OVERALL SCORE
      =================================================== */}

      <section className="dashboard-card review-score-card">

        <div className="review-score-content">

          <div>

            <p className="eyebrow">
              {t("reviews.score.eyebrow")}
            </p>

            <h2>
              {t("reviews.score.title")}
            </h2>

            <p>
              {t("reviews.score.description")}
            </p>

          </div>

          <div className="review-score-circle">

            <strong>
              {overallScore}%
            </strong>

            <span>
              {t("reviews.score.progress")}
            </span>

          </div>

        </div>

        <div className="progress-bar">

          <div
            style={{
              width: `${overallScore}%`,
            }}
          />

        </div>

      </section>

      {/* ===================================================
          CORE METRICS
      =================================================== */}

      <section className="reviews-stats-grid">

        {/* GOALS */}

        <div className="dashboard-card review-stat-card">

          <div className="review-stat-icon">
            🎯
          </div>

          <div>

            <span>
              {t("reviews.metrics.goals")}
            </span>

            <strong>
              {goalStats.progress}%
            </strong>

            <small>
              {goalStats.completed}{" "}
              {t("reviews.metrics.completed")} ·{" "}
              {goalStats.active}{" "}
              {t("reviews.metrics.active")}
            </small>

          </div>

        </div>

        {/* PLANNER */}

        <div className="dashboard-card review-stat-card">

          <div className="review-stat-icon">
            📅
          </div>

          <div>

            <span>
              {t("reviews.metrics.planner")}
            </span>

            <strong>
              {plannerStats.completion}%
            </strong>

            <small>
              {plannerStats.completedPlans}{" "}
              {t("reviews.metrics.of")}{" "}
              {plannerStats.totalPlans}{" "}
              {t("reviews.metrics.plansCompleted")}
            </small>

          </div>

        </div>

        {/* INCOME */}

        <div className="dashboard-card review-stat-card">

          <div className="review-stat-icon">
            ↗
          </div>

          <div>

            <span>
              {t("reviews.metrics.income")}
            </span>

            <strong>
              {formatMoney(
                financeStats.income
              )}
            </strong>

            <small>
              {t("reviews.metrics.recordedIncome")}
            </small>

          </div>

        </div>

        {/* EXPENSE */}

        <div className="dashboard-card review-stat-card">

          <div className="review-stat-icon">
            ↘
          </div>

          <div>

            <span>
              {t("reviews.metrics.expenses")}
            </span>

            <strong>
              {formatMoney(
                financeStats.expenses
              )}
            </strong>

            <small>
              {t("reviews.metrics.recordedSpending")}
            </small>

          </div>

        </div>

      </section>

      {/* ===================================================
          GOALS REVIEW
      =================================================== */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {t("reviews.goals.eyebrow")}
            </p>

            <h2>
              {t("reviews.goals.title")}
            </h2>

            <p>
              {t("reviews.goals.description")}
            </p>

          </div>

          <Link
            to="/goals"
            className="finance-view-link"
          >
            {t("reviews.actions.openGoals")} →
          </Link>

        </div>

        {goals.length === 0 ? (

          <div className="empty-state">

            <div className="empty-state-icon">
              🎯
            </div>

            <h3>
              {t("reviews.goals.emptyTitle")}
            </h3>

            <p>
              {t("reviews.goals.emptyDescription")}
            </p>

            <Link
              to="/goals"
              className="primary-button"
            >
              {t("reviews.actions.createGoal")}
            </Link>

          </div>

        ) : (

          <div className="review-goals-list">

            {goals
              .slice(0, 5)
              .map((goal, index) => {

                const progress =
                  Math.min(
                    Math.max(
                      safeNumber(
                        goal?.progress
                      ),
                      0
                    ),
                    100
                  );

                const goalStatus =
                  goal?.status ||
                  t("reviews.goalStatus.active");

                return (

                  <div
                    className="review-goal-row"
                    key={
                      goal?.id ||
                      `${goal?.title || "goal"}-${index}`
                    }
                  >

                    <div>

                      <h3>
                        {goal?.title ||
                          goal?.name ||
                          t("reviews.goalStatus.untitled")}
                      </h3>

                      <span>
                        {goalStatus}
                      </span>

                    </div>

                    <div className="review-goal-progress">

                      <div className="progress-bar">

                        <div
                          style={{
                            width:
                              `${progress}%`,
                          }}
                        />

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>

                  </div>

                );
              })}

          </div>

        )}

      </section>

      {/* ===================================================
          FINANCE REVIEW
      =================================================== */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {t("reviews.finance.eyebrow")}
            </p>

            <h2>
              {t("reviews.finance.title")}
            </h2>

            <p>
              {t("reviews.finance.description")}
            </p>

          </div>

          <Link
            to="/finance"
            className="finance-view-link"
          >
            {t("reviews.actions.openFinance")} →
          </Link>

        </div>

        <div className="review-finance-grid">

          <div className="review-finance-item">

            <span>
              {t("reviews.finance.income")}
            </span>

            <strong className="money-income">
              +{formatMoney(
                financeStats.income
              )}
            </strong>

          </div>

          <div className="review-finance-item">

            <span>
              {t("reviews.finance.expenses")}
            </span>

            <strong className="money-expense">
              -{formatMoney(
                financeStats.expenses
              )}
            </strong>

          </div>

          <div className="review-finance-item">

            <span>
              {t("reviews.finance.balance")}
            </span>

            <strong>
              {formatMoney(
                financeStats.balance
              )}
            </strong>

          </div>

        </div>

      </section>

      {/* ===================================================
          PLANNER REVIEW
      =================================================== */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {t("reviews.planner.eyebrow")}
            </p>

            <h2>
              {t("reviews.planner.title")}
            </h2>

            <p>
              {t("reviews.planner.description")}
            </p>

          </div>

          <Link
            to="/daily-planner"
            className="finance-view-link"
          >
            {t("reviews.actions.openPlanner")} →
          </Link>

        </div>

        <div className="review-planner-summary">

          <div className="review-planner-number">

            <strong>
              {plannerStats.completedPlans}
            </strong>

            <span>
              {t("reviews.planner.completedPlans")}
            </span>

          </div>

          <div className="review-planner-number">

            <strong>
              {plannerStats.totalPlans}
            </strong>

            <span>
              {t("reviews.planner.totalPlans")}
            </span>

          </div>

          <div className="review-planner-number">

            <strong>
              {plannerStats.completion}%
            </strong>

            <span>
              {t("reviews.planner.completionRate")}
            </span>

          </div>

        </div>

        <div className="progress-bar">

          <div
            style={{
              width:
                `${plannerStats.completion}%`,
            }}
          />

        </div>

      </section>

      {/* ===================================================
          REFLECTION
      =================================================== */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {t("reviews.reflection.eyebrow")}
            </p>

            <h2>
              {t("reviews.reflection.title")}
            </h2>

            <p>
              {t("reviews.reflection.description")}
            </p>

          </div>

        </div>

        <textarea
          className="review-reflection-input"
          rows={8}
          value={reflection}
          onChange={(event) =>
            setReflection(
              event.target.value
            )
          }
          placeholder={t(
            "reviews.reflection.placeholder"
          )}
        />

        <div className="review-reflection-actions">

          <button
            type="button"
            className="primary-button"
            onClick={saveReflection}
          >
            {t("reviews.reflection.save")}
          </button>

        </div>

      </section>

      {/* ===================================================
          NEXT ACTION
      =================================================== */}

      <section className="dashboard-card review-next-action">

        <div className="review-next-icon">
          →
        </div>

        <div>

          <p className="eyebrow">
            {t("reviews.nextAction.eyebrow")}
          </p>

          <h2>
            {t("reviews.nextAction.title")}
          </h2>

          <p>
            {t("reviews.nextAction.description")}
          </p>

        </div>

        <Link
          to="/goals"
          className="primary-button"
        >
          {t("reviews.nextAction.button")} →
        </Link>

      </section>

    </div>
  );
}

/* =========================================================
   EXPORT
========================================================= */

export default Reviews;