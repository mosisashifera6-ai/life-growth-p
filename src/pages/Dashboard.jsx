import { useMemo } from "react";
import { Link } from "react-router-dom";

import { useGoals } from "../hooks/useGoals";
import { useTasks } from "../hooks/useTasks";
import { useHabits } from "../hooks/useHabits";
import { useLanguage } from "../context/LanguageContext";

import "./Dashboard.css";


/* =========================================================
   DASHBOARD
   ========================================================= */

function Dashboard() {

  const { t } = useLanguage();

  const { goals = [] } = useGoals();
  const { tasks = [] } = useTasks();
  const { habits = [] } = useHabits();


  /* =======================================================
     GOAL STATISTICS
     ======================================================= */

  const goalStats = useMemo(() => {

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

    const progress =
      total === 0
        ? 0
        : Math.round(
            goals.reduce(
              (sum, goal) =>
                sum + (Number(goal.progress) || 0),
              0
            ) / total
          );

    return {
      total,
      completed,
      active,
      progress,
    };

  }, [goals]);


  /* =======================================================
     TASK STATISTICS
     ======================================================= */

  const taskStats = useMemo(() => {

    const total = tasks.length;

    const completed = tasks.filter(
      (task) => task.completed === true
    ).length;

    const remaining = Math.max(
      total - completed,
      0
    );

    const progress =
      total === 0
        ? 0
        : Math.round(
            (completed / total) * 100
          );

    return {
      total,
      completed,
      remaining,
      progress,
    };

  }, [tasks]);


  /* =======================================================
     HABIT STATISTICS
     ======================================================= */

  const habitStats = useMemo(() => {

    const total = habits.length;

    const completed = habits.filter(
      (habit) =>
        habit.completed === true ||
        habit.todayCompleted === true
    ).length;

    const progress =
      total === 0
        ? 0
        : Math.round(
            (completed / total) * 100
          );

    return {
      total,
      completed,
      progress,
    };

  }, [habits]);


  /* =======================================================
     LIFE GROWTH SCORE
     ======================================================= */

  const lifeGrowthScore = useMemo(() => {

    return Math.round(
      (
        goalStats.progress +
        taskStats.progress +
        habitStats.progress
      ) / 3
    );

  }, [
    goalStats.progress,
    taskStats.progress,
    habitStats.progress,
  ]);


  /* =======================================================
     SCORE MESSAGE
     ======================================================= */

  const scoreMessage = useMemo(() => {

    if (lifeGrowthScore >= 85) {
      return t("dashboard.messages.excellent");
    }

    if (lifeGrowthScore >= 65) {
      return t("dashboard.messages.strong");
    }

    if (lifeGrowthScore >= 40) {
      return t("dashboard.messages.progress");
    }

    if (lifeGrowthScore > 0) {
      return t("dashboard.messages.keepGoing");
    }

    return t("dashboard.messages.start");

  }, [lifeGrowthScore, t]);


  /* =======================================================
     SCORE STATUS
     ======================================================= */

  const scoreStatus = useMemo(() => {

    if (lifeGrowthScore >= 80) {
      return "excellent";
    }

    if (lifeGrowthScore >= 60) {
      return "strong";
    }

    if (lifeGrowthScore >= 30) {
      return "building";
    }

    return "start";

  }, [lifeGrowthScore]);


  /* =======================================================
     RENDER
     ======================================================= */

  return (

    <div className="dashboard-page">


      {/* ===================================================
          HEADER
          =================================================== */}

      <header className="dashboard-header">

        <div>

          <div className="dashboard-eyebrow">

            <span className="dashboard-eyebrow-dot" />

            {t("dashboard.eyebrow")}

          </div>

          <h1>
            {t("dashboard.title")}
          </h1>

          <p>
            {t("dashboard.subtitle")}
          </p>

        </div>


        <div className="dashboard-header-actions">

          <Link
            to="/daily-planner"
            className="dashboard-action secondary"
          >
            <span>▣</span>
            {t("dashboard.planDay")}
          </Link>

          <Link
            to="/goals"
            className="dashboard-action primary"
          >
            <span>+</span>
            {t("dashboard.newGoal")}
          </Link>

        </div>

      </header>


      {/* ===================================================
          HERO SCORE
          =================================================== */}

      <section className="dashboard-hero-card">

        <div className="hero-card-background-grid" />

        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />


        {/* SCORE */}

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
                    (427 * lifeGrowthScore) /
                      100,
                }}
              />

            </svg>


            <div className="score-center">

              <span>
                {t("dashboard.lifeScore")}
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


        {/* HERO CONTENT */}

        <div className="hero-card-content">

          <div className="hero-card-label">

            <span className={`score-status ${scoreStatus}`}>
              {scoreStatus === "excellent"
                ? "●"
                : scoreStatus === "strong"
                ? "●"
                : scoreStatus === "building"
                ? "●"
                : "○"}
            </span>

            {t("dashboard.currentMomentum")}

          </div>


          <h2>
            {scoreMessage}
          </h2>


          <p>
            {t("dashboard.heroDescription")}
          </p>


          <div className="hero-metrics">

            <div>
              <strong>
                {goalStats.progress}%
              </strong>

              <span>
                {t("dashboard.goals")}
              </span>
            </div>


            <div>
              <strong>
                {taskStats.progress}%
              </strong>

              <span>
                {t("dashboard.tasks")}
              </span>
            </div>


            <div>
              <strong>
                {habitStats.progress}%
              </strong>

              <span>
                {t("dashboard.habits")}
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* ===================================================
          KPI GRID
          =================================================== */}

      <section className="dashboard-kpi-grid">


        <KpiCard
          icon="◎"
          label={t("dashboard.activeGoals")}
          value={goalStats.active}
          detail={`${goalStats.completed} ${t(
            "dashboard.completed"
          )}`}
          progress={goalStats.progress}
          accent="purple"
          link="/goals"
        />


        <KpiCard
          icon="✓"
          label={t("dashboard.todayTasks")}
          value={taskStats.remaining}
          detail={`${taskStats.completed} ${t(
            "dashboard.completed"
          )}`}
          progress={taskStats.progress}
          accent="blue"
          link="/daily-planner"
        />


        <KpiCard
          icon="↻"
          label={t("dashboard.habitsToday")}
          value={habitStats.completed}
          detail={`${habitStats.total} ${t(
            "dashboard.total"
          )}`}
          progress={habitStats.progress}
          accent="green"
          link="/habits"
        />


        <KpiCard
          icon="↗"
          label={t("dashboard.overallProgress")}
          value={`${goalStats.progress}%`}
          detail={t("dashboard.goalMomentum")}
          progress={goalStats.progress}
          accent="orange"
          link="/progress"
        />

      </section>


      {/* ===================================================
          MAIN DASHBOARD GRID
          =================================================== */}

      <section className="dashboard-main-grid">


        {/* =================================================
            GOALS
            ================================================= */}

        <div className="dashboard-panel goals-panel">

          <PanelHeader
            eyebrow={t("dashboard.focus")}
            title={t("dashboard.goalProgress")}
            action={t("dashboard.viewAll")}
            link="/goals"
          />


          {goals.length === 0 ? (

            <EmptyState
              icon="◎"
              title={t("dashboard.noGoals")}
              description={t(
                "dashboard.noGoalsDescription"
              )}
              action={t("dashboard.createGoal")}
              link="/goals"
            />

          ) : (

            <div className="goal-list">

              {goals.slice(0, 6).map((goal) => {

                const progress = Math.min(
                  Math.max(
                    Number(goal.progress) || 0,
                    0
                  ),
                  100
                );

                return (

                  <div
                    className="goal-row"
                    key={goal.id}
                  >

                    <div className="goal-row-top">

                      <div className="goal-title-area">

                        <span className="goal-dot" />

                        <strong>
                          {goal.title}
                        </strong>

                      </div>

                      <span className="goal-percent">
                        {progress}%
                      </span>

                    </div>


                    <div className="dashboard-progress">

                      <div
                        style={{
                          width: `${progress}%`,
                        }}
                      />

                    </div>


                    <div className="goal-row-bottom">

                      <span>
                        {goal.category ||
                          t("dashboard.personal")}
                      </span>

                      <span>
                        {goal.status ||
                          t("dashboard.active")}
                      </span>

                    </div>

                  </div>

                );

              })}

            </div>

          )}

        </div>


        {/* =================================================
            DAILY EXECUTION
            ================================================= */}

        <div className="dashboard-panel execution-panel">

          <PanelHeader
            eyebrow={t("dashboard.execution")}
            title={t("dashboard.todayOverview")}
            action={t("dashboard.openPlanner")}
            link="/daily-planner"
          />


          <div className="execution-score">

            <div className="execution-circle">

              <svg viewBox="0 0 120 120">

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
                      (302 *
                        taskStats.progress) /
                        100,
                  }}
                />

              </svg>


              <div>

                <strong>
                  {taskStats.progress}%
                </strong>

                <span>
                  {t("dashboard.complete")}
                </span>

              </div>

            </div>


            <div className="execution-copy">

              <strong>
                {taskStats.completed} /{" "}
                {taskStats.total}
              </strong>

              <span>
                {t("dashboard.tasksCompleted")}
              </span>

              <p>
                {taskStats.remaining > 0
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
              label={t("dashboard.completed")}
              value={taskStats.completed}
            />

            <MiniStat
              label={t("dashboard.remaining")}
              value={taskStats.remaining}
            />

            <MiniStat
              label={t("dashboard.total")}
              value={taskStats.total}
            />

          </div>

        </div>

      </section>


      {/* ===================================================
          BOTTOM INSIGHT GRID
          =================================================== */}

      <section className="dashboard-bottom-grid">


        {/* HABITS */}

        <div className="dashboard-panel habit-panel">

          <PanelHeader
            eyebrow={t("dashboard.consistency")}
            title={t("dashboard.habitMomentum")}
            action={t("dashboard.viewHabits")}
            link="/habits"
          />


          <div className="habit-progress">

            <div className="habit-number">
              <strong>
                {habitStats.progress}
              </strong>

              <span>
                %
              </span>
            </div>


            <div className="habit-info">

              <strong>
                {habitStats.completed} /{" "}
                {habitStats.total}
              </strong>

              <span>
                {t("dashboard.habitsCompleted")}
              </span>

            </div>

          </div>


          <div className="dashboard-progress large">

            <div
              style={{
                width: `${habitStats.progress}%`,
              }}
            />

          </div>


          <p className="panel-description">
            {t("dashboard.habitDescription")}
          </p>

        </div>


        {/* QUICK ACTIONS */}

        <div className="dashboard-panel quick-panel">

          <PanelHeader
            eyebrow={t("dashboard.shortcuts")}
            title={t("dashboard.quickActions")}
          />


          <div className="quick-actions">

            <QuickAction
              icon="◎"
              title={t("dashboard.goals")}
              description={t(
                "dashboard.manageGoals"
              )}
              link="/goals"
            />

            <QuickAction
              icon="▣"
              title={t("dashboard.planner")}
              description={t(
                "dashboard.planToday"
              )}
              link="/daily-planner"
            />

            <QuickAction
              icon="↗"
              title={t("dashboard.progress")}
              description={t(
                "dashboard.reviewProgress"
              )}
              link="/progress"
            />

            <QuickAction
              icon="★"
              title={t("dashboard.achievements")}
              description={t(
                "dashboard.seeAchievements"
              )}
              link="/achievements"
            />

          </div>

        </div>

      </section>


      {/* ===================================================
          FOOTER INSIGHT
          =================================================== */}

      <section className="dashboard-insight">

        <div className="insight-symbol">
          ✦
        </div>

        <div>

          <span>
            {t("dashboard.dailyPrinciple")}
          </span>

          <p>
            {t("dashboard.principleText")}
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
            width: `${progress}%`,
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


      {action && link && (

        <Link
          to={link}
          className="panel-action"
        >
          {action}
          <span>→</span>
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
        <span>→</span>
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


export default Dashboard;