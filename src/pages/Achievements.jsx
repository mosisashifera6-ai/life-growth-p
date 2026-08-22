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
        category: t("achievements.categories.goals"),
        rarity: t("achievements.rarity.common"),
        rarityKey: "common",
        unlocked: totalGoals >= 1,
      },

      {
        id: "five-goals",
        icon: "🏗️",
        title: t("achievements.goalBuilder.title"),
        description: t("achievements.goalBuilder.description"),
        requirement: t("achievements.goalBuilder.requirement"),
        current: totalGoals,
        target: 5,
        category: t("achievements.categories.goals"),
        rarity: t("achievements.rarity.rare"),
        rarityKey: "rare",
        unlocked: totalGoals >= 5,
      },

      {
        id: "ten-goals",
        icon: "🚀",
        title: t("achievements.visionary.title"),
        description: t("achievements.visionary.description"),
        requirement: t("achievements.visionary.requirement"),
        current: totalGoals,
        target: 10,
        category: t("achievements.categories.goals"),
        rarity: t("achievements.rarity.epic"),
        rarityKey: "epic",
        unlocked: totalGoals >= 10,
      },

      {
        id: "completed-goal",
        icon: "✅",
        title: t("achievements.finisher.title"),
        description: t("achievements.finisher.description"),
        requirement: t("achievements.finisher.requirement"),
        current: completedGoals,
        target: 1,
        category: t("achievements.categories.completion"),
        rarity: t("achievements.rarity.common"),
        rarityKey: "common",
        unlocked: completedGoals >= 1,
      },

      {
        id: "five-completed",
        icon: "🔥",
        title: t("achievements.goalMaster.title"),
        description: t("achievements.goalMaster.description"),
        requirement: t("achievements.goalMaster.requirement"),
        current: completedGoals,
        target: 5,
        category: t("achievements.categories.completion"),
        rarity: t("achievements.rarity.rare"),
        rarityKey: "rare",
        unlocked: completedGoals >= 5,
      },

      {
        id: "ten-completed",
        icon: "👑",
        title: t("achievements.eliteFinisher.title"),
        description: t("achievements.eliteFinisher.description"),
        requirement: t("achievements.eliteFinisher.requirement"),
        current: completedGoals,
        target: 10,
        category: t("achievements.categories.completion"),
        rarity: t("achievements.rarity.legendary"),
        rarityKey: "legendary",
        unlocked: completedGoals >= 10,
      },

      {
        id: "quarter-progress",
        icon: "🌱",
        title: t("achievements.momentum.title"),
        description: t("achievements.momentum.description"),
        requirement: t("achievements.momentum.requirement"),
        current: safeProgress,
        target: 25,
        category: t("achievements.categories.progress"),
        rarity: t("achievements.rarity.common"),
        rarityKey: "common",
        unlocked: safeProgress >= 25,
      },

      {
        id: "half-progress",
        icon: "⚡",
        title: t("achievements.momentumBuilder.title"),
        description: t("achievements.momentumBuilder.description"),
        requirement: t("achievements.momentumBuilder.requirement"),
        current: safeProgress,
        target: 50,
        category: t("achievements.categories.progress"),
        rarity: t("achievements.rarity.rare"),
        rarityKey: "rare",
        unlocked: safeProgress >= 50,
      },

      {
        id: "seventy-five-progress",
        icon: "💎",
        title: t("achievements.highPerformer.title"),
        description: t("achievements.highPerformer.description"),
        requirement: t("achievements.highPerformer.requirement"),
        current: safeProgress,
        target: 75,
        category: t("achievements.categories.progress"),
        rarity: t("achievements.rarity.epic"),
        rarityKey: "epic",
        unlocked: safeProgress >= 75,
      },

      {
        id: "perfect-progress",
        icon: "🏆",
        title: t("achievements.perfectProgress.title"),
        description: t("achievements.perfectProgress.description"),
        requirement: t("achievements.perfectProgress.requirement"),
        current: safeProgress,
        target: 100,
        category: t("achievements.categories.progress"),
        rarity: t("achievements.rarity.legendary"),
        rarityKey: "legendary",
        unlocked: safeProgress >= 100,
      },
    ];
  }, [
    t,
    totalGoals,
    completedGoals,
    overallProgress,
  ]);

  /*
   * =========================================================
   * ACHIEVEMENT STATS
   * =========================================================
   */

  const unlockedAchievements = achievements.filter(
    (achievement) => achievement.unlocked
  );

  const achievementRate =
    achievements.length > 0
      ? Math.round(
          (unlockedAchievements.length /
            achievements.length) *
            100
        )
      : 0;

  /*
   * =========================================================
   * NEXT ACHIEVEMENT
   * =========================================================
   */

  const nextAchievement = useMemo(() => {
    return (
      achievements.find(
        (achievement) => !achievement.unlocked
      ) ||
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
    Math.floor(
      unlockedAchievements.length / 2
    ) + 1
  );

  const currentLevelStart = Math.max(
    0,
    (level - 1) * 2
  );

  const levelProgress = Math.min(
    100,
    Math.round(
      ((unlockedAchievements.length -
        currentLevelStart) /
        2) *
        100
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
        Number(b.progress || 0) -
        Number(a.progress || 0)
    );
  }, [goals]);

  /*
   * =========================================================
   * RARITY CLASS
   * =========================================================
   */

  const getRarityClass = (rarityKey) => {
    return String(rarityKey)
      .toLowerCase()
      .replace(/\s+/g, "-");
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
            {t("achievements.header.eyebrow")}
          </span>

          <h1>
            {t("achievements.header.title")}
          </h1>

          <p>
            {t("achievements.header.description")}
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
              / {achievements.length}{" "}
              {t("achievements.header.unlocked")}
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

                <span>
                  {t("achievements.hero.level")}
                </span>

                <strong>
                  {level}
                </strong>

              </div>

            </div>

            <div className="hero-text">

              <span className="hero-label">
                {t("achievements.hero.journey")}
              </span>

              <h2>
                {t("achievements.hero.title")}
              </h2>

              <p>
                {t("achievements.hero.description")}
              </p>

            </div>

          </div>


          <div className="hero-progress">

            <div className="hero-progress-header">

              <span>
                {t("achievements.hero.levelProgress", {
                  level,
                })}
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
              {unlockedAchievements.length}{" "}
              {t("achievements.hero.unlockedAchievements")}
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
              {t("achievements.stats.unlocked")}
            </span>

            <strong>
              {unlockedAchievements.length}
            </strong>

            <small>
              {t("achievements.stats.earned")}
            </small>

          </div>

        </div>


        <div className="achievement-stat-card">

          <div className="stat-icon blue">
            🎯
          </div>

          <div className="stat-content">

            <span>
              {t("achievements.stats.totalGoals")}
            </span>

            <strong>
              {totalGoals}
            </strong>

            <small>
              {t("achievements.stats.goalsCreated")}
            </small>

          </div>

        </div>


        <div className="achievement-stat-card">

          <div className="stat-icon green">
            ✓
          </div>

          <div className="stat-content">

            <span>
              {t("achievements.stats.completed")}
            </span>

            <strong>
              {completedGoals}
            </strong>

            <small>
              {t("achievements.stats.goalsFinished")}
            </small>

          </div>

        </div>


        <div className="achievement-stat-card">

          <div className="stat-icon orange">
            ↗
          </div>

          <div className="stat-content">

            <span>
              {t("achievements.stats.progress")}
            </span>

            <strong>
              {Math.round(overallProgress)}%
            </strong>

            <small>
              {t("achievements.stats.overallProgress")}
            </small>

          </div>

        </div>

      </section>


      {/* =====================================================
          NEXT MILESTONE
          ===================================================== */}

      {nextAchievement &&
        !nextAchievement.unlocked && (

          <section className="next-achievement-card">

            <div className="next-achievement-icon">
              {nextAchievement.icon}
            </div>

            <div className="next-achievement-info">

              <div className="next-achievement-top">

                <div>

                  <span className="section-eyebrow">
                    {t(
                      "achievements.nextMilestone.label"
                    )}
                  </span>

                  <h3>
                    {nextAchievement.title}
                  </h3>

                </div>

                <span
                  className={`rarity-badge ${getRarityClass(
                    nextAchievement.rarityKey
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
              {t(
                "achievements.collection.label"
              )}
            </span>

            <h2>
              {t(
                "achievements.collection.title"
              )}
            </h2>

            <p>
              {t(
                "achievements.collection.description"
              )}
            </p>

          </div>

          <div className="collection-progress">

            <div className="collection-progress-text">

              <span>
                {t(
                  "achievements.collection.completion"
                )}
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

          {achievements.map(
            (achievement) => {

              const progress =
                Math.min(
                  100,
                  Math.round(
                    (Number(
                      achievement.current
                    ) /
                      Number(
                        achievement.target
                      )) *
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
                          achievement.rarityKey
                        )
                      }`}
                    >
                      {achievement.unlocked
                        ? achievement.icon
                        : "🔒"}
                    </div>

                    <span
                      className={`rarity-badge ${getRarityClass(
                        achievement.rarityKey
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
                          {t(
                            "achievements.card.unlocked"
                          )}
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
            }
          )}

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
                {t(
                  "achievements.goalMilestones.label"
                )}
              </span>

              <h2>
                {t(
                  "achievements.goalMilestones.title"
                )}
              </h2>

              <p>
                {t(
                  "achievements.goalMilestones.description"
                )}
              </p>

            </div>

          </div>


          <div className="goal-milestones-card">

            {sortedGoals.map(
              (goal, index) => {

                const progress =
                  Math.min(
                    100,
                    Math.max(
                      0,
                      Number(
                        goal.progress
                      ) || 0
                    )
                  );

                const isComplete =
                  progress >= 100;

                return (

                  <div
                    className="goal-milestone"
                    key={
                      goal.id || index
                    }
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
                          {goal.title ||
                            goal.name ||
                            t(
                              "achievements.goalMilestones.untitled"
                            )}
                        </strong>

                        <span>
                          {Math.round(
                            progress
                          )}%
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
                            ? t(
                                "achievements.goalMilestones.completed"
                              )
                            : progress > 0
                            ? t(
                                "achievements.goalMilestones.inProgress"
                              )
                            : t(
                                "achievements.goalMilestones.notStarted"
                              )}

                        </span>

                        {isComplete && (

                          <span className="completed-label">

                            ✓{" "}
                            {t(
                              "achievements.goalMilestones.completed"
                            )}

                          </span>

                        )}

                      </div>

                    </div>

                  </div>
                );
              }
            )}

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
            {t(
              "achievements.empty.label"
            )}
          </span>

          <h2>
            {t(
              "achievements.empty.title"
            )}
          </h2>

          <p>
            {t(
              "achievements.empty.description"
            )}
          </p>

        </section>

      )}

    </div>
  );
}

export default Achievements;