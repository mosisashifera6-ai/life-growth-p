import { useLanguage } from "../context/LanguageContext";
import { useMemo } from "react";
import { useGoals } from "../hooks/useGoals";
import "./Achievements.css";

function Achievements() {
  const { t } = useLanguage();
  const {
    goals = [],
    totalGoals = 0,
    completedGoals = 0,
    overallProgress = 0,
  } = useGoals();

  /*
   * =========================================================
   * ACHIEVEMENT DEFINITIONS
   * =========================================================
   */

  const achievements = useMemo(() => {
    const safeProgress = Math.min(
      100,
      Math.max(0, Number(overallProgress) || 0)
    );

    return [
      {
        id: "first-goal",
        icon: "🎯",
        title: t("achievements.firstGoal.title"),
        description: t("achievements.firstGoal.description"),
        requirement: t("achievements.firstGoal.requirement"),
        current: totalGoals,
        target: 1,
        category: "Goals",
        rarity: "Common",
        unlocked: totalGoals >= 1,
      },

      {
        id: "five-goals",
        icon: "🏗️",
        title: "Goal Builder",
        description: "Build a foundation of five meaningful goals.",
        requirement: "Create 5 goals",
        current: totalGoals,
        target: 5,
        category: "Goals",
        rarity: "Rare",
        unlocked: totalGoals >= 5,
      },

      {
        id: "ten-goals",
        icon: "🚀",
        title: "Visionary",
        description: "Create ten goals and define a bigger vision.",
        requirement: "Create 10 goals",
        current: totalGoals,
        target: 10,
        category: "Goals",
        rarity: "Epic",
        unlocked: totalGoals >= 10,
      },

      {
        id: "completed-goal",
        icon: "✅",
        title: "Finisher",
        description: "Complete your first goal.",
        requirement: "Complete 1 goal",
        current: completedGoals,
        target: 1,
        category: "Completion",
        rarity: "Common",
        unlocked: completedGoals >= 1,
      },

      {
        id: "five-completed",
        icon: "🔥",
        title: "Goal Master",
        description: "Complete five goals and prove your consistency.",
        requirement: "Complete 5 goals",
        current: completedGoals,
        target: 5,
        category: "Completion",
        rarity: "Rare",
        unlocked: completedGoals >= 5,
      },

      {
        id: "ten-completed",
        icon: "👑",
        title: "Elite Finisher",
        description: "Complete ten goals through consistent execution.",
        requirement: "Complete 10 goals",
        current: completedGoals,
        target: 10,
        category: "Completion",
        rarity: "Legendary",
        unlocked: completedGoals >= 10,
      },

      {
        id: "quarter-progress",
        icon: "🌱",
        title: "Momentum",
        description: "Reach 25% overall progress across your goals.",
        requirement: "Reach 25% progress",
        current: safeProgress,
        target: 25,
        category: "Progress",
        rarity: "Common",
        unlocked: safeProgress >= 25,
      },

      {
        id: "half-progress",
        icon: "⚡",
        title: "Momentum Builder",
        description: "Push your overall progress beyond the halfway point.",
        requirement: "Reach 50% progress",
        current: safeProgress,
        target: 50,
        category: "Progress",
        rarity: "Rare",
        unlocked: safeProgress >= 50,
      },

      {
        id: "seventy-five-progress",
        icon: "💎",
        title: "High Performer",
        description: "Reach 75% overall progress.",
        requirement: "Reach 75% progress",
        current: safeProgress,
        target: 75,
        category: "Progress",
        rarity: "Epic",
        unlocked: safeProgress >= 75,
      },

      {
        id: "perfect-progress",
        icon: "🏆",
        title: "Perfect Progress",
        description: "Reach 100% overall goal progress.",
        requirement: "Reach 100% progress",
        current: safeProgress,
        target: 100,
        category: "Progress",
        rarity: "Legendary",
        unlocked: safeProgress >= 100,
      },
    ];
  }, [totalGoals, completedGoals, overallProgress]);

  /*
   * =========================================================
   * ACHIEVEMENT STATS
   * =========================================================
   */

  const unlockedAchievements = achievements.filter(
    (achievement) => achievement.unlocked
  );

  const lockedAchievements = achievements.filter(
    (achievement) => !achievement.unlocked
  );

  const achievementRate =
    achievements.length > 0
      ? Math.round(
          (unlockedAchievements.length / achievements.length) * 100
        )
      : 0;

  /*
   * =========================================================
   * NEXT ACHIEVEMENT
   * =========================================================
   */

  const nextAchievement = useMemo(() => {
    return (
      achievements.find((achievement) => !achievement.unlocked) ||
      achievements[achievements.length - 1]
    );
  }, [achievements]);

  const nextProgress = nextAchievement
    ? Math.min(
        100,
        Math.round(
          (Number(nextAchievement.current) /
            Number(nextAchievement.target)) *
            100
        )
      )
    : 100;

  /*
   * =========================================================
   * LEVEL SYSTEM
   * =========================================================
   */

  const level = Math.max(
    1,
    Math.floor(unlockedAchievements.length / 2) + 1
  );

  const currentLevelStart = Math.max(0, (level - 1) * 2);

  const levelProgress = Math.min(
    100,
    Math.round(
      ((unlockedAchievements.length - currentLevelStart) / 2) * 100
    )
  );

  /*
   * =========================================================
   * GOAL SORTING
   * =========================================================
   */

  const sortedGoals = useMemo(() => {
    return [...goals].sort(
      (a, b) =>
        Number(b.progress || 0) - Number(a.progress || 0)
    );
  }, [goals]);

  /*
   * =========================================================
   * RARITY CLASS
   * =========================================================
   */

  const getRarityClass = (rarity) => {
    return rarity.toLowerCase().replace(/\s+/g, "-");
  };

  /*
   * =========================================================
   * RENDER
   * =========================================================
   */

  return (
    <div className="achievements-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <header className="achievements-header">

        <div>
          <span className="achievements-eyebrow">
            REVIEW · MILESTONES
          </span>

          <h1>
            Achievements
          </h1>

          <p>
            Track your progress, unlock milestones, and see
            how far you've come.
          </p>
        </div>

        <div className="achievement-header-badge">
          <span className="header-badge-icon">
            🏆
          </span>

          <div>
            <strong>
              {unlockedAchievements.length}
            </strong>

            <span>
              / {achievements.length} unlocked
            </span>
          </div>
        </div>

      </header>


      {/* =====================================================
          HERO / LEVEL CARD
          ===================================================== */}

      <section className="achievement-hero">

        <div className="achievement-hero-glow" />

        <div className="hero-content">

          <div className="hero-left">

            <div className="level-orb">

              <div className="level-orb-inner">
                <span>LEVEL</span>
                <strong>{level}</strong>
              </div>

            </div>

            <div className="hero-text">

              <span className="hero-label">
                YOUR JOURNEY
              </span>

              <h2>
                You're building momentum.
              </h2>

              <p>
                Every goal completed is another step toward
                becoming the person you want to be.
              </p>

            </div>

          </div>


          <div className="hero-progress">

            <div className="hero-progress-header">

              <span>
                Level {level} Progress
              </span>

              <strong>
                {levelProgress}%
              </strong>

            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${levelProgress}%`,
                }}
              />
            </div>

            <p>
              {unlockedAchievements.length} achievements
              unlocked
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          SUMMARY CARDS
          ===================================================== */}

      <section className="achievement-stats">

        <div className="achievement-stat-card">

          <div className="stat-icon purple">
            🏆
          </div>

          <div className="stat-content">

            <span>
              Unlocked
            </span>

            <strong>
              {unlockedAchievements.length}
            </strong>

            <small>
              Achievements earned
            </small>

          </div>

        </div>


        <div className="achievement-stat-card">

          <div className="stat-icon blue">
            🎯
          </div>

          <div className="stat-content">

            <span>
              Total Goals
            </span>

            <strong>
              {totalGoals}
            </strong>

            <small>
              Goals created
            </small>

          </div>

        </div>


        <div className="achievement-stat-card">

          <div className="stat-icon green">
            ✓
          </div>

          <div className="stat-content">

            <span>
              Completed
            </span>

            <strong>
              {completedGoals}
            </strong>

            <small>
              Goals finished
            </small>

          </div>

        </div>


        <div className="achievement-stat-card">

          <div className="stat-icon orange">
            ↗
          </div>

          <div className="stat-content">

            <span>
              Progress
            </span>

            <strong>
              {Math.round(overallProgress)}%
            </strong>

            <small>
              Overall goal progress
            </small>

          </div>

        </div>

      </section>


      {/* =====================================================
          NEXT MILESTONE
          ===================================================== */}

      {nextAchievement && !nextAchievement.unlocked && (

        <section className="next-achievement-card">

          <div className="next-achievement-icon">
            {nextAchievement.icon}
          </div>

          <div className="next-achievement-info">

            <div className="next-achievement-top">

              <div>
                <span className="section-eyebrow">
                  NEXT MILESTONE
                </span>

                <h3>
                  {nextAchievement.title}
                </h3>
              </div>

              <span
                className={`rarity-badge ${getRarityClass(
                  nextAchievement.rarity
                )}`}
              >
                {nextAchievement.rarity}
              </span>

            </div>

            <p>
              {nextAchievement.description}
            </p>

            <div className="next-progress">

              <div className="next-progress-label">

                <span>
                  {nextAchievement.current} /{" "}
                  {nextAchievement.target}
                </span>

                <strong>
                  {nextProgress}%
                </strong>

              </div>

              <div className="progress-track small">
                <div
                  className="progress-fill"
                  style={{
                    width: `${nextProgress}%`,
                  }}
                />
              </div>

            </div>

          </div>

        </section>
      )}


      {/* =====================================================
          ACHIEVEMENT COLLECTION
          ===================================================== */}

      <section className="achievements-section">

        <div className="section-title-row">

          <div>
            <span className="section-eyebrow">
              COLLECTION
            </span>

            <h2>
              Your Achievements
            </h2>

            <p>
              Milestones you've earned and challenges
              waiting for you.
            </p>
          </div>

          <div className="collection-progress">

            <div className="collection-progress-text">

              <span>
                Completion
              </span>

              <strong>
                {achievementRate}%
              </strong>

            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${achievementRate}%`,
                }}
              />
            </div>

          </div>

        </div>


        <div className="achievement-grid">

          {achievements.map((achievement) => {

            const progress = Math.min(
              100,
              Math.round(
                (Number(achievement.current) /
                  Number(achievement.target)) *
                  100
              )
            );

            return (
              <article
                className={`achievement-card ${
                  achievement.unlocked
                    ? "unlocked"
                    : "locked"
                }`}
                key={achievement.id}
              >

                <div className="achievement-card-top">

                  <div
                    className={`achievement-icon ${
                      getRarityClass(
                        achievement.rarity
                      )
                    }`}
                  >
                    {achievement.unlocked
                      ? achievement.icon
                      : "🔒"}
                  </div>

                  <span
                    className={`rarity-badge ${getRarityClass(
                      achievement.rarity
                    )}`}
                  >
                    {achievement.rarity}
                  </span>

                </div>


                <div className="achievement-card-body">

                  <span className="achievement-category">
                    {achievement.category}
                  </span>

                  <h3>
                    {achievement.title}
                  </h3>

                  <p>
                    {achievement.description}
                  </p>

                </div>


                <div className="achievement-card-footer">

                  {achievement.unlocked ? (

                    <div className="achievement-earned">

                      <span className="earned-check">
                        ✓
                      </span>

                      <span>
                        Achievement unlocked
                      </span>

                    </div>

                  ) : (

                    <div className="achievement-requirement">

                      <div className="requirement-row">

                        <span>
                          {achievement.requirement}
                        </span>

                        <strong>
                          {Math.min(
                            achievement.current,
                            achievement.target
                          )}
                          /
                          {achievement.target}
                        </strong>

                      </div>

                      <div className="progress-track tiny">

                        <div
                          className="progress-fill"
                          style={{
                            width: `${progress}%`,
                          }}
                        />

                      </div>

                    </div>

                  )}

                </div>

              </article>
            );
          })}

        </div>

      </section>


      {/* =====================================================
          GOAL MILESTONES
          ===================================================== */}

      {goals.length > 0 && (

        <section className="goal-milestones-section">

          <div className="section-title-row">

            <div>

              <span className="section-eyebrow">
                GOAL PROGRESS
              </span>

              <h2>
                Goal Milestones
              </h2>

              <p>
                Your individual goals and how close they
                are to completion.
              </p>

            </div>

          </div>


          <div className="goal-milestones-card">

            {sortedGoals.map((goal, index) => {

              const progress = Math.min(
                100,
                Math.max(
                  0,
                  Number(goal.progress) || 0
                )
              );

              const isComplete = progress >= 100;

              return (
                <div
                  className="goal-milestone"
                  key={goal.id || index}
                >

                  <div className="goal-milestone-icon">

                    {isComplete
                      ? "🏆"
                      : progress > 0
                      ? "🚀"
                      : "○"}

                  </div>


                  <div className="goal-milestone-content">

                    <div className="goal-milestone-header">

                      <strong>
                        {goal.title}
                      </strong>

                      <span>
                        {progress}%
                      </span>

                    </div>


                    <div className="progress-track">

                      <div
                        className={`progress-fill ${
                          isComplete
                            ? "complete"
                            : ""
                        }`}
                        style={{
                          width: `${progress}%`,
                        }}
                      />

                    </div>


                    <div className="goal-milestone-meta">

                      <span>
                        {isComplete
                          ? "Completed"
                          : progress > 0
                          ? "In progress"
                          : "Not started"}
                      </span>

                      {isComplete && (
                        <span className="completed-label">
                          ✓ Completed
                        </span>
                      )}

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </section>
      )}


      {/* =====================================================
          EMPTY STATE
          ===================================================== */}

      {totalGoals === 0 && (

        <section className="achievement-empty">

          <div className="empty-icon">
            🌱
          </div>

          <span className="section-eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            Your first achievement is waiting.
          </h2>

          <p>
            Create your first goal and begin building
            your achievement collection.
          </p>

        </section>
      )}

    </div>
  );
}

export default Achievements;