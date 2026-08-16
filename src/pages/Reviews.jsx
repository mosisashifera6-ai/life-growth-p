import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useGoals } from "../hooks/useGoals";
import { useTasks } from "../hooks/useTasks";
import { useHabits } from "../hooks/useHabits";

import "./Reviews.css";

const REVIEWS_STORAGE_KEY = "lifeGrowth_reviews";

const REVIEW_TYPES = [
  {
    id: "daily",
    label: "Daily",
    description: "Reflect on today",
    icon: "◷",
  },
  {
    id: "weekly",
    label: "Weekly",
    description: "Review the week",
    icon: "▦",
  },
  {
    id: "monthly",
    label: "Monthly",
    description: "Measure the month",
    icon: "◫",
  },
];

const MOODS = [
  { value: 1, label: "Very low", icon: "☹" },
  { value: 2, label: "Low", icon: "◔" },
  { value: 3, label: "Okay", icon: "◐" },
  { value: 4, label: "Good", icon: "◕" },
  { value: 5, label: "Excellent", icon: "☺" },
];

const ENERGIES = [
  { value: 1, label: "Drained" },
  { value: 2, label: "Low" },
  { value: 3, label: "Balanced" },
  { value: 4, label: "Strong" },
  { value: 5, label: "Peak" },
];

const FOCUS_LEVELS = [
  { value: 1, label: "Distracted" },
  { value: 2, label: "Low" },
  { value: 3, label: "Moderate" },
  { value: 4, label: "Focused" },
  { value: 5, label: "Deep focus" },
];

function Reviews() {
  // =========================================================
  // DATA
  // =========================================================

  const { goals = [] } = useGoals();
  const { tasks = [] } = useTasks();
  const { habits = [] } = useHabits();

  // =========================================================
  // REVIEW STATE
  // =========================================================

  const [reviews, setReviews] = useState([]);

  const [reviewType, setReviewType] = useState("weekly");

  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [focus, setFocus] = useState(3);

  const [wins, setWins] = useState("");
  const [challenges, setChallenges] = useState("");
  const [lessons, setLessons] = useState("");
  const [improvements, setImprovements] = useState("");
  const [gratitude, setGratitude] = useState("");
  const [priorities, setPriorities] = useState("");

  const [editingReviewId, setEditingReviewId] =
    useState(null);

  const [search, setSearch] = useState("");
  const [historyFilter, setHistoryFilter] =
    useState("all");

  // =========================================================
  // LOAD REVIEWS
  // =========================================================

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(
          REVIEWS_STORAGE_KEY
        );

      if (!saved) {
        setReviews([]);
        return;
      }

      const parsed = JSON.parse(saved);

      setReviews(
        Array.isArray(parsed)
          ? parsed
          : []
      );
    } catch (error) {
      console.error(
        "Failed to load reviews:",
        error
      );

      setReviews([]);
    }
  }, []);

  // =========================================================
  // SAVE REVIEWS
  // =========================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        REVIEWS_STORAGE_KEY,
        JSON.stringify(reviews)
      );
    } catch (error) {
      console.error(
        "Failed to save reviews:",
        error
      );
    }
  }, [reviews]);

  // =========================================================
  // TASK STATISTICS
  // =========================================================

  const taskStats = useMemo(() => {
    const total = tasks.length;

    const completed = tasks.filter(
      (task) =>
        task.completed === true ||
        task.status === "Completed"
    ).length;

    const percentage =
      total > 0
        ? Math.round(
            (completed / total) * 100
          )
        : 0;

    return {
      total,
      completed,
      percentage,
    };
  }, [tasks]);

  // =========================================================
  // HABIT STATISTICS
  // =========================================================

  const habitStats = useMemo(() => {
    const total = habits.length;

    const completed = habits.filter(
      (habit) =>
        habit.completed === true ||
        habit.todayCompleted === true ||
        habit.status === "Completed"
    ).length;

    const percentage =
      total > 0
        ? Math.round(
            (completed / total) * 100
          )
        : 0;

    return {
      total,
      completed,
      percentage,
    };
  }, [habits]);

  // =========================================================
  // GOAL STATISTICS
  // =========================================================

  const goalStats = useMemo(() => {
    const total = goals.length;

    const completed = goals.filter(
      (goal) =>
        goal.status === "Completed" ||
        Number(goal.progress) >= 100
    ).length;

    const average =
      total > 0
        ? Math.round(
            goals.reduce(
              (sum, goal) =>
                sum +
                Math.min(
                  100,
                  Math.max(
                    0,
                    Number(
                      goal.progress || 0
                    )
                  )
                ),
              0
            ) / total
          )
        : 0;

    return {
      total,
      completed,
      average,
    };
  }, [goals]);

  // =========================================================
  // LIFE SCORE
  // =========================================================

  const lifeScore = useMemo(() => {
    const taskScore =
      taskStats.percentage;

    const habitScore =
      habitStats.percentage;

    const goalScore =
      goalStats.average;

    const reflectionScore =
      reviews.length > 0
        ? Math.min(
            reviews.length * 10,
            100
          )
        : 0;

    return Math.round(
      taskScore * 0.35 +
        habitScore * 0.25 +
        goalScore * 0.3 +
        reflectionScore * 0.1
    );
  }, [
    taskStats,
    habitStats,
    goalStats,
    reviews,
  ]);

  // =========================================================
  // RESET FORM
  // =========================================================

  const resetForm = () => {
    setEditingReviewId(null);

    setReviewType("weekly");

    setMood(3);
    setEnergy(3);
    setFocus(3);

    setWins("");
    setChallenges("");
    setLessons("");
    setImprovements("");
    setGratitude("");
    setPriorities("");
  };

  // =========================================================
  // EDIT REVIEW
  // =========================================================

  const editReview = (review) => {
    setEditingReviewId(review.id);

    setReviewType(
      review.type || "weekly"
    );

    setMood(review.mood || 3);
    setEnergy(review.energy || 3);
    setFocus(review.focus || 3);

    setWins(review.wins || "");
    setChallenges(
      review.challenges || ""
    );
    setLessons(review.lessons || "");
    setImprovements(
      review.improvements || ""
    );
    setGratitude(
      review.gratitude || ""
    );
    setPriorities(
      review.priorities || ""
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = (event) => {
    event.preventDefault();

    const review = {
      id:
        editingReviewId ||
        `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}`,

      type: reviewType,

      mood,
      energy,
      focus,

      wins: wins.trim(),
      challenges: challenges.trim(),
      lessons: lessons.trim(),
      improvements:
        improvements.trim(),
      gratitude:
        gratitude.trim(),
      priorities:
        priorities.trim(),

      stats: {
        tasksCompleted:
          taskStats.completed,

        tasksTotal:
          taskStats.total,

        habitsCompleted:
          habitStats.completed,

        habitsTotal:
          habitStats.total,

        goalProgress:
          goalStats.average,

        lifeScore,
      },

      date:
        editingReviewId
          ? reviews.find(
              (item) =>
                item.id ===
                editingReviewId
            )?.date ||
            new Date().toISOString()
          : new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),
    };

    if (editingReviewId) {
      setReviews((current) =>
        current.map((item) =>
          item.id ===
          editingReviewId
            ? review
            : item
        )
      );
    } else {
      setReviews((current) => [
        review,
        ...current,
      ]);
    }

    resetForm();
  };

  // =========================================================
  // DELETE REVIEW
  // =========================================================

  const deleteReview = (id) => {
    const confirmed =
      window.confirm(
        "Delete this review permanently?"
      );

    if (!confirmed) return;

    setReviews((current) =>
      current.filter(
        (review) =>
          review.id !== id
      )
    );

    if (editingReviewId === id) {
      resetForm();
    }
  };

  // =========================================================
  // FILTER HISTORY
  // =========================================================

  const filteredReviews = useMemo(() => {
    const normalizedSearch =
      search
        .trim()
        .toLowerCase();

    return reviews.filter(
      (review) => {
        const matchesType =
          historyFilter === "all" ||
          review.type ===
            historyFilter;

        if (!matchesType) {
          return false;
        }

        if (!normalizedSearch) {
          return true;
        }

        const content = [
          review.wins,
          review.challenges,
          review.lessons,
          review.improvements,
          review.gratitude,
          review.priorities,
        ]
          .join(" ")
          .toLowerCase();

        return content.includes(
          normalizedSearch
        );
      }
    );
  }, [
    reviews,
    search,
    historyFilter,
  ]);

  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDate = (date) => {
    if (!date) return "";

    const parsed =
      new Date(date);

    if (
      Number.isNaN(
        parsed.getTime()
      )
    ) {
      return "";
    }

    return parsed.toLocaleDateString(
      undefined,
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  // =========================================================
  // REVIEW LABEL
  // =========================================================

  const getReviewType = (type) => {
    return (
      REVIEW_TYPES.find(
        (item) =>
          item.id === type
      ) ||
      REVIEW_TYPES[1]
    );
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="page reviews-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="reviews-hero">

        <div className="reviews-hero-content">

          <p className="eyebrow">
            REVIEW
          </p>

          <h1>
            Understand your
            <span> progress.</span>
          </h1>

          <p className="reviews-hero-description">
            Reflection turns experience into
            insight. Review what happened,
            understand what worked, and decide
            what deserves your attention next.
          </p>

          <div className="reviews-hero-actions">

            <a
              href="#new-review"
              className="reviews-primary-button"
            >
              + Start Review
            </a>

            <a
              href="#review-history"
              className="reviews-secondary-button"
            >
              View History
            </a>

          </div>

        </div>


        {/* LIFE SCORE */}

        <div className="life-score-card">

          <div className="life-score-ring">
            <span>
              {lifeScore}
            </span>
          </div>

          <div>

            <span>
              LIFE SCORE
            </span>

            <strong>
              {lifeScore >= 80
                ? "Excellent momentum"
                : lifeScore >= 60
                ? "Moving forward"
                : lifeScore >= 30
                ? "Keep building"
                : "Time to begin"}
            </strong>

            <small>
              Based on your current activity
            </small>

          </div>

        </div>

      </section>


      {/* =====================================================
          OVERVIEW
          ===================================================== */}

      <section className="review-overview">

        <div className="review-overview-card">

          <span>
            GOAL PROGRESS
          </span>

          <strong>
            {goalStats.average}%
          </strong>

          <div className="mini-progress">
            <div
              style={{
                width:
                  `${goalStats.average}%`,
              }}
            />
          </div>

          <small>
            {goalStats.completed} of{" "}
            {goalStats.total} completed
          </small>

        </div>


        <div className="review-overview-card">

          <span>
            TASK COMPLETION
          </span>

          <strong>
            {taskStats.percentage}%
          </strong>

          <div className="mini-progress">
            <div
              style={{
                width:
                  `${taskStats.percentage}%`,
              }}
            />
          </div>

          <small>
            {taskStats.completed} of{" "}
            {taskStats.total} completed
          </small>

        </div>


        <div className="review-overview-card">

          <span>
            HABIT CONSISTENCY
          </span>

          <strong>
            {habitStats.percentage}%
          </strong>

          <div className="mini-progress">
            <div
              style={{
                width:
                  `${habitStats.percentage}%`,
              }}
            />
          </div>

          <small>
            {habitStats.completed} of{" "}
            {habitStats.total} completed
          </small>

        </div>


        <div className="review-overview-card">

          <span>
            REVIEWS COMPLETED
          </span>

          <strong>
            {reviews.length}
          </strong>

          <small>
            Reflection sessions
          </small>

        </div>

      </section>


      {/* =====================================================
          REVIEW BUILDER
          ===================================================== */}

      <section
        className="review-builder dashboard-card"
        id="new-review"
      >

        <div className="review-builder-header">

          <div>

            <p className="eyebrow">
              {editingReviewId
                ? "EDIT REFLECTION"
                : "REFLECTION"}
            </p>

            <h2>
              {editingReviewId
                ? "Update your review"
                : "Take a moment to reflect"}
            </h2>

            <p>
              Honest reflection helps you make
              better decisions about what comes next.
            </p>

          </div>

          {editingReviewId && (
            <button
              type="button"
              className="review-cancel-button"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </div>


        {/* REVIEW TYPE */}

        <div className="review-type-selector">

          {REVIEW_TYPES.map(
            (type) => (

              <button
                type="button"
                key={type.id}
                className={
                  reviewType ===
                  type.id
                    ? "review-type active"
                    : "review-type"
                }
                onClick={() =>
                  setReviewType(
                    type.id
                  )
                }
              >

                <span className="review-type-icon">
                  {type.icon}
                </span>

                <span>

                  <strong>
                    {type.label}
                  </strong>

                  <small>
                    {type.description}
                  </small>

                </span>

              </button>

            )
          )}

        </div>


        <form
          className="review-form"
          onSubmit={handleSubmit}
        >

          {/* =================================================
              RATINGS
              ================================================= */}

          <div className="review-ratings">

            {/* MOOD */}

            <div className="rating-card">

              <div className="rating-header">

                <span>
                  Mood
                </span>

                <strong>
                  {
                    MOODS.find(
                      (item) =>
                        item.value ===
                        mood
                    )?.label
                  }
                </strong>

              </div>

              <div className="rating-options">

                {MOODS.map(
                  (item) => (

                    <button
                      type="button"
                      key={
                        item.value
                      }
                      className={
                        mood ===
                        item.value
                          ? "rating-option active"
                          : "rating-option"
                      }
                      onClick={() =>
                        setMood(
                          item.value
                        )
                      }
                    >

                      <span>
                        {item.icon}
                      </span>

                      <small>
                        {item.value}
                      </small>

                    </button>

                  )
                )}

              </div>

            </div>


            {/* ENERGY */}

            <div className="rating-card">

              <div className="rating-header">

                <span>
                  Energy
                </span>

                <strong>
                  {
                    ENERGIES.find(
                      (item) =>
                        item.value ===
                        energy
                    )?.label
                  }
                </strong>

              </div>

              <div className="rating-options">

                {ENERGIES.map(
                  (item) => (

                    <button
                      type="button"
                      key={
                        item.value
                      }
                      className={
                        energy ===
                        item.value
                          ? "rating-option active"
                          : "rating-option"
                      }
                      onClick={() =>
                        setEnergy(
                          item.value
                        )
                      }
                    >

                      <span>
                        {item.value}
                      </span>

                    </button>

                  )
                )}

              </div>

            </div>


            {/* FOCUS */}

            <div className="rating-card">

              <div className="rating-header">

                <span>
                  Focus
                </span>

                <strong>
                  {
                    FOCUS_LEVELS.find(
                      (item) =>
                        item.value ===
                        focus
                    )?.label
                  }
                </strong>

              </div>

              <div className="rating-options">

                {FOCUS_LEVELS.map(
                  (item) => (

                    <button
                      type="button"
                      key={
                        item.value
                      }
                      className={
                        focus ===
                        item.value
                          ? "rating-option active"
                          : "rating-option"
                      }
                      onClick={() =>
                        setFocus(
                          item.value
                        )
                      }
                    >

                      <span>
                        {item.value}
                      </span>

                    </button>

                  )
                )}

              </div>

            </div>

          </div>


          {/* =================================================
              REFLECTION QUESTIONS
              ================================================= */}

          <div className="reflection-grid">

            <div className="reflection-field">

              <label>
                What went well?
              </label>

              <textarea
                value={wins}
                onChange={(event) =>
                  setWins(
                    event.target.value
                  )
                }
                placeholder="Record your wins, progress, or moments you are proud of..."
                rows={5}
              />

            </div>


            <div className="reflection-field">

              <label>
                What was difficult?
              </label>

              <textarea
                value={challenges}
                onChange={(event) =>
                  setChallenges(
                    event.target.value
                  )
                }
                placeholder="What blocked you, distracted you, or did not go as planned?"
                rows={5}
              />

            </div>


            <div className="reflection-field">

              <label>
                What did you learn?
              </label>

              <textarea
                value={lessons}
                onChange={(event) =>
                  setLessons(
                    event.target.value
                  )
                }
                placeholder="Capture an important lesson or insight..."
                rows={5}
              />

            </div>


            <div className="reflection-field">

              <label>
                What should improve?
              </label>

              <textarea
                value={improvements}
                onChange={(event) =>
                  setImprovements(
                    event.target.value
                  )
                }
                placeholder="What would you change if you could repeat this period?"
                rows={5}
              />

            </div>


            <div className="reflection-field">

              <label>
                What are you grateful for?
              </label>

              <textarea
                value={gratitude}
                onChange={(event) =>
                  setGratitude(
                    event.target.value
                  )
                }
                placeholder="Write down something meaningful you appreciate..."
                rows={4}
              />

            </div>


            <div className="reflection-field">

              <label>
                What comes next?
              </label>

              <textarea
                value={priorities}
                onChange={(event) =>
                  setPriorities(
                    event.target.value
                  )
                }
                placeholder="Choose the most important priorities for the next period..."
                rows={4}
              />

            </div>

          </div>


          {/* =================================================
              SNAPSHOT
              ================================================= */}

          <div className="review-snapshot">

            <div>

              <span>
                CURRENT SNAPSHOT
              </span>

              <strong>
                {lifeScore}% life momentum
              </strong>

            </div>

            <div className="snapshot-items">

              <span>
                ✓ {taskStats.completed} tasks
              </span>

              <span>
                ✓ {habitStats.completed} habits
              </span>

              <span>
                ◈ {goalStats.average}% goals
              </span>

            </div>

          </div>


          <div className="review-form-actions">

            <button
              type="submit"
              className="reviews-primary-button"
            >
              {editingReviewId
                ? "Save Review"
                : "Complete Review"}
            </button>

            {editingReviewId && (
              <button
                type="button"
                className="reviews-secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </section>


      {/* =====================================================
          HISTORY
          ===================================================== */}

      <section
        className="review-history dashboard-card"
        id="review-history"
      >

        <div className="review-history-header">

          <div>

            <p className="eyebrow">
              REFLECTION HISTORY
            </p>

            <h2>
              Your Reviews
            </h2>

            <p>
              Look back and identify patterns in
              your growth.
            </p>

          </div>

          <span className="review-history-count">
            {reviews.length}{" "}
            {reviews.length === 1
              ? "review"
              : "reviews"}
          </span>

        </div>


        {/* FILTER */}

        <div className="review-history-controls">

          <div className="review-search">

            <span>
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search your reflections..."
            />

          </div>


          <div className="review-filters">

            {[
              "all",
              "daily",
              "weekly",
              "monthly",
            ].map((filter) => (

              <button
                type="button"
                key={filter}
                className={
                  historyFilter ===
                  filter
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setHistoryFilter(
                    filter
                  )
                }
              >
                {filter === "all"
                  ? "All"
                  : filter
                      .charAt(0)
                      .toUpperCase() +
                    filter.slice(1)}
              </button>

            ))}

          </div>

        </div>


        {/* HISTORY LIST */}

        {filteredReviews.length === 0 ? (

          <div className="reviews-empty">

            <div className="reviews-empty-icon">
              ◫
            </div>

            <h3>
              No reflections yet
            </h3>

            <p>
              Your review history will appear
              here after you complete your first
              reflection.
            </p>

            <a
              href="#new-review"
              className="reviews-primary-button"
            >
              Start Your First Review
            </a>

          </div>

        ) : (

          <div className="review-history-list">

            {filteredReviews.map(
              (review) => {

                const type =
                  getReviewType(
                    review.type
                  );

                return (

                  <article
                    className="review-history-item"
                    key={review.id}
                  >

                    <div className="review-history-icon">
                      {type.icon}
                    </div>


                    <div className="review-history-content">

                      <div className="review-history-title">

                        <div>

                          <span className="review-type-badge">
                            {type.label}
                          </span>

                          <h3>
                            {type.label} Reflection
                          </h3>

                        </div>

                        <time>
                          {formatDate(
                            review.date
                          )}
                        </time>

                      </div>


                      <div className="review-history-metrics">

                        <span>
                          Mood{" "}
                          {review.mood}/5
                        </span>

                        <span>
                          Energy{" "}
                          {review.energy}/5
                        </span>

                        <span>
                          Focus{" "}
                          {review.focus}/5
                        </span>

                        <span>
                          Life{" "}
                          {review.stats
                            ?.lifeScore ??
                            0}%
                        </span>

                      </div>


                      {review.wins && (
                        <p>
                          <strong>
                            Win:
                          </strong>{" "}
                          {review.wins}
                        </p>
                      )}

                    </div>


                    <div className="review-history-actions">

                      <button
                        type="button"
                        onClick={() =>
                          editReview(
                            review
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="danger"
                        onClick={() =>
                          deleteReview(
                            review.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </article>

                );
              }
            )}

          </div>

        )}

      </section>


      {/* =====================================================
          GUIDANCE
          ===================================================== */}

      <section className="review-guidance">

        <div className="guidance-icon">
          ✦
        </div>

        <div>

          <p className="eyebrow">
            REMEMBER
          </p>

          <h2>
            Progress is easier to understand
            when you stop and look back.
          </h2>

          <p>
            Do not use reviews to judge yourself.
            Use them to discover patterns, adjust
            your strategy, and make the next step
            clearer.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Reviews;