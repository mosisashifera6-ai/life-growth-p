import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useGoals } from "../hooks/useGoals";
import "./Reviews.css";

/* =========================================================
   STORAGE KEYS
========================================================= */

const DAILY_PLANNER_KEY = "lifeGrowth_dailyPlanner";
const FINANCE_KEY = "lifeGrowth_finance_transactions";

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
     STATE
  ======================================================= */

  const [reviewPeriod, setReviewPeriod] = useState("week");

  const [reflection, setReflection] = useState(() => {
    return readStorage(
      "lifeGrowth_reviews_reflection",
      ""
    );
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
    return readStorage(
      DAILY_PLANNER_KEY,
      {}
    );
  }, []);

  /* =======================================================
     FINANCE DATA
  ======================================================= */

  const transactions = useMemo(() => {
    const data = readStorage(
      FINANCE_KEY,
      []
    );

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
        safeNumber(goal?.progress) >= 100
    ).length;

    const active = goals.filter(
      (goal) =>
        goal?.status !== "Completed" &&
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
                    safeNumber(
                      goal?.progress
                    ),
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

    if (
      Array.isArray(plannerData)
    ) {
      plannerData.forEach((day) => {
        const plans = Array.isArray(
          day?.plans
        )
          ? day.plans
          : [];

        totalPlans += plans.length;

        completedPlans += plans.filter(
          (plan) =>
            plan?.completed === true
        ).length;
      });
    } else if (
      plannerData &&
      typeof plannerData === "object"
    ) {
      Object.values(
        plannerData
      ).forEach((day) => {
        const plans = Array.isArray(
          day?.plans
        )
          ? day.plans
          : [];

        totalPlans += plans.length;

        completedPlans += plans.filter(
          (plan) =>
            plan?.completed === true
        ).length;
      });
    }

    const completion =
      totalPlans > 0
        ? Math.round(
            (completedPlans /
              totalPlans) *
              100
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

    transactions.forEach(
      (transaction) => {
        const amount = Math.abs(
          safeNumber(
            transaction?.amount
          )
        );

        const type =
          String(
            transaction?.type || ""
          ).toLowerCase();

        if (type === "income") {
          income += amount;
        }

        if (type === "expense") {
          expenses += amount;
        }
      }
    );

    return {
      income,
      expenses,
      balance:
        income - expenses,
    };
  }, [transactions]);

  /* =======================================================
     OVERALL SCORE
  ======================================================= */

  const overallScore = useMemo(() => {
    const goalScore =
      goalStats.progress;

    const plannerScore =
      plannerStats.completion;

    const financeScore =
      financeStats.income > 0
        ? Math.min(
            Math.round(
              (financeStats.balance /
                financeStats.income) *
                100
            ),
            100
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
        "lifeGrowth_reviews_reflection",
        reflection
      );

      window.dispatchEvent(
        new Event(
          "reviewsDataUpdated"
        )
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
      ? "This Week"
      : reviewPeriod === "month"
      ? "This Month"
      : "This Year";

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
            REVIEW
          </p>

          <h1>
            Reviews
          </h1>

          <p className="dashboard-subtitle">
            Review your progress, understand
            your patterns, and decide what to
            improve next.
          </p>
        </div>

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
            Week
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
            Month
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
            Year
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
              Reflection creates direction.
            </h2>

            <p>
              Look at what you actually did,
              not only what you planned. Use
              your data to make your next
              decisions more intentional.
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
              OVERALL REVIEW
            </p>

            <h2>
              Your Growth Score
            </h2>

            <p>
              A simple snapshot based on your
              goals and planned activity.
            </p>

          </div>

          <div className="review-score-circle">

            <strong>
              {overallScore}%
            </strong>

            <span>
              Progress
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
              GOALS
            </span>

            <strong>
              {goalStats.progress}%
            </strong>

            <small>
              {goalStats.completed} completed ·{" "}
              {goalStats.active} active
            </small>

          </div>

        </div>

        {/* PLANS */}

        <div className="dashboard-card review-stat-card">

          <div className="review-stat-icon">
            📅
          </div>

          <div>

            <span>
              PLANNER
            </span>

            <strong>
              {plannerStats.completion}%
            </strong>

            <small>
              {plannerStats.completedPlans} of{" "}
              {plannerStats.totalPlans} plans
              completed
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
              INCOME
            </span>

            <strong>
              {formatMoney(
                financeStats.income
              )}
            </strong>

            <small>
              Recorded income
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
              EXPENSES
            </span>

            <strong>
              {formatMoney(
                financeStats.expenses
              )}
            </strong>

            <small>
              Recorded spending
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
              GOALS
            </p>

            <h2>
              Goal Review
            </h2>

            <p>
              Check whether your actions are
              moving your important goals
              forward.
            </p>

          </div>

          <Link
            to="/goals"
            className="finance-view-link"
          >
            Open Goals →
          </Link>

        </div>

        {goals.length === 0 ? (

          <div className="empty-state">

            <div className="empty-state-icon">
              🎯
            </div>

            <h3>
              No goals yet
            </h3>

            <p>
              Create goals before reviewing
              your long-term progress.
            </p>

            <Link
              to="/goals"
              className="primary-button"
            >
              Create Goal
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
                          "Untitled Goal"}
                      </h3>

                      <span>
                        {goal?.status ||
                          "Active"}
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
              FINANCE
            </p>

            <h2>
              Financial Review
            </h2>

            <p>
              Review your recorded money flow
              and current balance.
            </p>

          </div>

          <Link
            to="/finance"
            className="finance-view-link"
          >
            Open Finance →
          </Link>

        </div>

        <div className="review-finance-grid">

          <div className="review-finance-item">

            <span>
              INCOME
            </span>

            <strong className="money-income">
              +{formatMoney(
                financeStats.income
              )}
            </strong>

          </div>

          <div className="review-finance-item">

            <span>
              EXPENSES
            </span>

            <strong className="money-expense">
              -{formatMoney(
                financeStats.expenses
              )}
            </strong>

          </div>

          <div className="review-finance-item">

            <span>
              BALANCE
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
              EXECUTION
            </p>

            <h2>
              Planner Review
            </h2>

            <p>
              Compare what you planned with
              what you completed.
            </p>

          </div>

          <Link
            to="/daily-planner"
            className="finance-view-link"
          >
            Open Planner →
          </Link>

        </div>

        <div className="review-planner-summary">

          <div className="review-planner-number">

            <strong>
              {plannerStats.completedPlans}
            </strong>

            <span>
              Completed Plans
            </span>

          </div>

          <div className="review-planner-number">

            <strong>
              {plannerStats.totalPlans}
            </strong>

            <span>
              Total Plans
            </span>

          </div>

          <div className="review-planner-number">

            <strong>
              {plannerStats.completion}%
            </strong>

            <span>
              Completion Rate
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
              REFLECTION
            </p>

            <h2>
              Personal Reflection
            </h2>

            <p>
              Write down what you learned from
              this period.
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
          placeholder="What went well? What did not go well? What should you change next?"
        />

        <div className="review-reflection-actions">

          <button
            type="button"
            className="primary-button"
            onClick={saveReflection}
          >
            Save Reflection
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
            NEXT STEP
          </p>

          <h2>
            Turn the review into action.
          </h2>

          <p>
            Choose one important improvement
            and add it to your goals or planner.
          </p>

        </div>

        <Link
          to="/goals"
          className="primary-button"
        >
          Improve Something →
        </Link>

      </section>

    </div>
  );
}

export default Reviews;