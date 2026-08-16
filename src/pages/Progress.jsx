import { useMemo } from "react";

import { useGoals } from "../hooks/useGoals";
import { useTasks } from "../hooks/useTasks";
import { useHabits } from "../hooks/useHabits";
import { getDailyStats } from "../utils/dailyUtils";

import "./Progress.css";

function Progress() {
  // =========================================================
  // DATA
  // =========================================================

  const { goals = [] } = useGoals();
  const { tasks = [] } = useTasks();
  const { habits = [] } = useHabits();

  // =========================================================
  // DAILY DATA
  // =========================================================

  const dailyStats = useMemo(() => {
    try {
      return getDailyStats(tasks, habits) || {};
    } catch (error) {
      console.error("Failed to calculate daily stats:", error);

      return {};
    }
  }, [tasks, habits]);

  const completedTasks = Number(
    dailyStats.completedTasks || 0
  );

  const completedHabits = Number(
    dailyStats.completedHabits || 0
  );

  const dailyCompletion = Math.min(
    100,
    Math.max(
      0,
      Number(dailyStats.completion || 0)
    )
  );

  // =========================================================
  // GOAL ANALYTICS
  // =========================================================

  const goalAnalytics = useMemo(() => {
    const total = goals.length;

    const completed = goals.filter(
      (goal) =>
        goal.status === "Completed" ||
        Number(goal.progress || 0) >= 100
    ).length;

    const active = goals.filter(
      (goal) =>
        goal.status !== "Completed" &&
        Number(goal.progress || 0) < 100
    ).length;

    const progressValues = goals.map((goal) =>
      Math.min(
        100,
        Math.max(
          0,
          Number(goal.progress || 0)
        )
      )
    );

    const average =
      total > 0
        ? Math.round(
            progressValues.reduce(
              (sum, value) => sum + value,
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
      const milestones = Array.isArray(
        goal.milestones
      )
        ? goal.milestones
        : [];

      milestoneTotal += milestones.length;

      milestoneCompleted += milestones.filter(
        (milestone) =>
          milestone.completed === true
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

  // =========================================================
  // OVERALL LIFE SCORE
  //
  // Combines:
  // - Goal progress
  // - Goal completion
  // - Today's activity
  // =========================================================

  const lifeScore = useMemo(() => {
    const goalProgress =
      goalAnalytics.average;

    const goalCompletion =
      goalAnalytics.completionRate;

    const activity =
      dailyCompletion;

    const score = Math.round(
      goalProgress * 0.5 +
        goalCompletion * 0.2 +
        activity * 0.3
    );

    return Math.min(
      100,
      Math.max(0, score)
    );
  }, [
    goalAnalytics.average,
    goalAnalytics.completionRate,
    dailyCompletion,
  ]);

  // =========================================================
  // JOURNEY STATUS
  // =========================================================

  const journeyStatus = useMemo(() => {
    if (lifeScore >= 90) {
      return {
        label: "Excellent Momentum",
        description:
          "You are consistently moving toward the life you want.",
        icon: "✦",
      };
    }

    if (lifeScore >= 75) {
      return {
        label: "Strong Momentum",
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
      label: "Ready to Begin",
      description:
        "Set a direction and start taking deliberate action.",
      icon: "○",
    };
  }, [lifeScore]);

  // =========================================================
  // GOAL DISTRIBUTION
  // =========================================================

  const goalDistribution = useMemo(() => {
    let starting = 0;
    let building = 0;
    let progressing = 0;
    let advanced = 0;

    goals.forEach((goal) => {
      const progress = Math.min(
        100,
        Math.max(
          0,
          Number(goal.progress || 0)
        )
      );

      if (progress >= 75) {
        advanced++;
      } else if (progress >= 40) {
        progressing++;
      } else if (progress > 0) {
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

  // =========================================================
  // TOP GOALS
  // =========================================================

  const topGoals = useMemo(() => {
    return [...goals]
      .sort(
        (a, b) =>
          Number(b.progress || 0) -
          Number(a.progress || 0)
      )
      .slice(0, 5);
  }, [goals]);

  // =========================================================
  // LOWEST GOALS
  // =========================================================

  const needsAttention = useMemo(() => {
    return [...goals]
      .filter(
        (goal) =>
          goal.status !== "Completed"
      )
      .sort(
        (a, b) =>
          Number(a.progress || 0) -
          Number(b.progress || 0)
      )
      .slice(0, 3);
  }, [goals]);

  // =========================================================
  // TODAY ACTIVITY
  // =========================================================

  const totalTasks = tasks.length;
  const totalHabits = habits.length;

  // =========================================================
  // DATE
  // =========================================================

  const today = new Date();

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

  // =========================================================
  // HELPERS
  // =========================================================

  const clamp = (value) =>
    Math.min(
      100,
      Math.max(
        0,
        Number(value || 0)
      )
    );

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="progress-page">

      {/* =====================================================
          HEADER
          ===================================================== */}

      <header className="progress-hero">

        <div className="progress-hero-content">

          <div className="progress-eyebrow">
            <span className="progress-eyebrow-dot" />
            PERSONAL GROWTH ANALYTICS
          </div>

          <h1>
            Know where you are.
            <span> Build where you're going.</span>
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

        {/* SCORE ORB */}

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


      {/* =====================================================
          JOURNEY STATUS
          ===================================================== */}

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


      {/* =====================================================
          CORE METRICS
          ===================================================== */}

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
              {dailyCompletion}%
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
              {goalAnalytics.milestoneCompleted} of{" "}
              {goalAnalytics.milestoneTotal}
            </small>

          </div>

        </article>

      </section>


      {/* =====================================================
          MAIN ANALYTICS GRID
          ===================================================== */}

      <section className="analytics-grid">

        {/* ===================================================
            OVERALL PROGRESS
            =================================================== */}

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
                width: `${lifeScore}%`,
              }}
            />

          </div>


          <div className="progress-scale">

            <span>
              Starting
            </span>

            <span>
              Building
            </span>

            <span>
              Growing
            </span>

            <span>
              Strong
            </span>

            <span>
              Excellent
            </span>

          </div>


          <div className="growth-breakdown">

            <div>

              <span>
                Goals
              </span>

              <strong>
                {goalAnalytics.average}%
              </strong>

            </div>

            <div>

              <span>
                Completion
              </span>

              <strong>
                {goalAnalytics.completionRate}%
              </strong>

            </div>

            <div>

              <span>
                Today
              </span>

              <strong>
                {dailyCompletion}%
              </strong>

            </div>

          </div>

        </article>


        {/* ===================================================
            GOAL DISTRIBUTION
            =================================================== */}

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


      {/* =====================================================
          GOAL PROGRESS CHART
          ===================================================== */}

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

            {topGoals.map((goal) => {

              const progress =
                clamp(goal.progress);

              return (

                <div
                  className="goal-chart-row"
                  key={goal.id}
                >

                  <div className="goal-chart-info">

                    <div>

                      <span>
                        {goal.category ||
                          "General"}
                      </span>

                      <h3>
                        {goal.title}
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
                        width: `${progress}%`,
                      }}
                    />

                  </div>

                </div>

              );
            })}

          </div>

        )}

      </section>


      {/* =====================================================
          DAILY ACTIVITY
          ===================================================== */}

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
                {completedTasks}
              </strong>

            </div>

            <h3>
              Tasks Completed
            </h3>

            <p>
              {totalTasks > 0
                ? `${completedTasks} of ${totalTasks} tasks completed`
                : "No tasks recorded yet."}
            </p>

          </article>


          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ◆
              </span>

              <strong>
                {completedHabits}
              </strong>

            </div>

            <h3>
              Habits Completed
            </h3>

            <p>
              {totalHabits > 0
                ? `${completedHabits} of ${totalHabits} habits completed`
                : "No habits recorded yet."}
            </p>

          </article>


          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ↗
              </span>

              <strong>
                {dailyCompletion}%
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


      {/* =====================================================
          MILESTONE TRACKER
          ===================================================== */}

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


      {/* =====================================================
          ATTENTION + ACHIEVEMENT
          ===================================================== */}

      <section className="two-column-section">

        {/* NEEDS ATTENTION */}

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
                (goal) => {

                  const progress =
                    clamp(
                      goal.progress
                    );

                  return (

                    <div
                      className="attention-item"
                      key={goal.id}
                    >

                      <div>

                        <h3>
                          {goal.title}
                        </h3>

                        <span>
                          {goal.category ||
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


      {/* =====================================================
          GOAL DETAILS
          ===================================================== */}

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

            {goals.map((goal) => {

              const progress =
                clamp(goal.progress);

              const isCompleted =
                goal.status ===
                  "Completed" ||
                progress >= 100;

              return (

                <div
                  className="all-goal-item"
                  key={goal.id}
                >

                  <div className="all-goal-main">

                    <div>

                      <span className="goal-category">
                        {goal.category ||
                          "General"}
                      </span>

                      <h3>
                        {goal.title}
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

                    {goal.deadline && (
                      <span>
                        Target:{" "}
                        {goal.deadline}
                      </span>
                    )}

                  </div>

                </div>

              );
            })}

          </div>

        )}

      </section>


      {/* =====================================================
          FINAL MESSAGE
          ===================================================== */}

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

export default Progress;