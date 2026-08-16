import "./Goals.css";
import { useMemo, useState } from "react";
import { useGoals } from "../hooks/useGoals";

const CATEGORIES = [
  "Personal",
  "Career",
  "Education",
  "Health",
  "Finance",
  "Relationships",
];

function Goals() {
  const {
    goals,
    addGoal,
    updateGoal,
    deleteGoal,
    completeGoal,
    reopenGoal,
    addMilestone,
    toggleMilestone,
    deleteMilestone,
  } = useGoals();

  // =========================================================
  // FORM STATE
  // =========================================================

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Personal");
  const [deadline, setDeadline] = useState("");

  const [editingGoalId, setEditingGoalId] = useState(null);

  const [milestoneInputs, setMilestoneInputs] = useState({});

  // =========================================================
  // SUMMARY
  // =========================================================

  const stats = useMemo(() => {
    const total = goals.length;

    const completed = goals.filter(
      (goal) => goal.status === "Completed"
    ).length;

    const active = goals.filter(
      (goal) => goal.status !== "Completed"
    ).length;

    const average =
      total > 0
        ? Math.round(
            goals.reduce(
              (sum, goal) =>
                sum + Number(goal.progress || 0),
              0
            ) / total
          )
        : 0;

    return {
      total,
      completed,
      active,
      average,
    };
  }, [goals]);

  // =========================================================
  // CLEAR FORM
  // =========================================================

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setCategory("Personal");
    setDeadline("");
  };

  // =========================================================
  // CANCEL EDIT
  // =========================================================

  const cancelEdit = () => {
    setEditingGoalId(null);
    clearForm();
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle) return;

    if (editingGoalId !== null) {
      updateGoal(editingGoalId, {
        title: cleanTitle,
        description: cleanDescription,
        category,
        deadline,
      });

      cancelEdit();
      return;
    }

    addGoal({
      title: cleanTitle,
      description: cleanDescription,
      category,
      deadline,
    });

    clearForm();
  };

  // =========================================================
  // EDIT
  // =========================================================

  const handleEditGoal = (goal) => {
    setEditingGoalId(goal.id);

    setTitle(goal.title || "");
    setDescription(goal.description || "");
    setCategory(goal.category || "Personal");
    setDeadline(goal.deadline || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // DELETE
  // =========================================================

  const handleDeleteGoal = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this goal?"
    );

    if (!confirmed) return;

    deleteGoal(id);

    if (editingGoalId === id) {
      cancelEdit();
    }
  };

  // =========================================================
  // MILESTONE INPUT
  // =========================================================

  const handleMilestoneInputChange = (
    goalId,
    value
  ) => {
    setMilestoneInputs((current) => ({
      ...current,
      [goalId]: value,
    }));
  };

  // =========================================================
  // ADD MILESTONE
  // =========================================================

  const handleAddMilestone = (goalId) => {
    const value =
      milestoneInputs[goalId] || "";

    if (!value.trim()) return;

    addMilestone(
      goalId,
      value.trim()
    );

    setMilestoneInputs((current) => ({
      ...current,
      [goalId]: "",
    }));
  };

  // =========================================================
  // MILESTONE ENTER
  // =========================================================

  const handleMilestoneKeyDown = (
    event,
    goalId
  ) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    handleAddMilestone(goalId);
  };

  // =========================================================
  // MILESTONE STATS
  // =========================================================

  const getMilestoneStats = (goal) => {
    const milestones = Array.isArray(
      goal.milestones
    )
      ? goal.milestones
      : [];

    const completed = milestones.filter(
      (milestone) =>
        milestone.completed === true
    ).length;

    const total = milestones.length;

    const progress =
      total > 0
        ? Math.round(
            (completed / total) * 100
          )
        : Number(goal.progress || 0);

    return {
      total,
      completed,
      progress,
    };
  };

  // =========================================================
  // DATE FORMAT
  // =========================================================

  const formatDeadline = (date) => {
    if (!date) return "";

    const parsed = new Date(
      `${date}T00:00:00`
    );

    if (Number.isNaN(parsed.getTime())) {
      return date;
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
  // DEADLINE STATUS
  // =========================================================

  const getDeadlineState = (deadline) => {
    if (!deadline) {
      return "none";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const target = new Date(
      `${deadline}T00:00:00`
    );

    if (target < today) {
      return "overdue";
    }

    const difference =
      Math.ceil(
        (target - today) /
          (1000 * 60 * 60 * 24)
      );

    if (difference <= 7) {
      return "soon";
    }

    return "normal";
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="goals-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="goals-hero">

        <div className="goals-hero-content">

          <div className="goals-kicker">
            <span className="goals-kicker-dot" />
            LONG-TERM DIRECTION
          </div>

          <h1>
            Turn your vision
            <span> into progress.</span>
          </h1>

          <p>
            Define meaningful goals, break them
            into milestones, and build the future
            one deliberate step at a time.
          </p>

        </div>

        <div className="goals-hero-symbol">
          ◎
        </div>

      </section>


      {/* =====================================================
          STATS
          ===================================================== */}

      <section className="goals-stats">

        <div className="goal-stat-card">

          <span className="goal-stat-label">
            TOTAL GOALS
          </span>

          <strong>
            {stats.total}
          </strong>

          <small>
            Goals you're building
          </small>

        </div>


        <div className="goal-stat-card">

          <span className="goal-stat-label">
            ACTIVE
          </span>

          <strong>
            {stats.active}
          </strong>

          <small>
            Currently in progress
          </small>

        </div>


        <div className="goal-stat-card">

          <span className="goal-stat-label">
            COMPLETED
          </span>

          <strong>
            {stats.completed}
          </strong>

          <small>
            Goals achieved
          </small>

        </div>


        <div className="goal-stat-card goal-stat-progress">

          <span className="goal-stat-label">
            AVERAGE PROGRESS
          </span>

          <strong>
            {stats.average}%
          </strong>

          <small>
            Across all goals
          </small>

        </div>

      </section>


      {/* =====================================================
          CREATE / EDIT
          ===================================================== */}

      <section className="goal-builder dashboard-card">

        <div className="goal-builder-header">

          <div>

            <p className="eyebrow">
              {editingGoalId !== null
                ? "EDIT GOAL"
                : "NEW GOAL"}
            </p>

            <h2>
              {editingGoalId !== null
                ? "Refine your goal"
                : "Create a meaningful goal"}
            </h2>

            <p>
              Make it specific enough to guide
              your daily actions.
            </p>

          </div>

          {editingGoalId !== null && (
            <button
              type="button"
              className="goal-cancel-top"
              onClick={cancelEdit}
            >
              Cancel editing
            </button>
          )}

        </div>


        <form
          className="goal-form"
          onSubmit={handleSubmit}
        >

          {/* TITLE */}

          <div className="form-group form-group-full">

            <label htmlFor="goal-title">
              Goal title
            </label>

            <input
              id="goal-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="e.g. Become a ...."
              maxLength={150}
            />

          </div>


          {/* DESCRIPTION */}

          <div className="form-group form-group-full">

            <label htmlFor="goal-description">
              Why does this matter?
            </label>

            <textarea
              id="goal-description"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder="Describe why this goal matters and what achieving it will change."
              rows={4}
              maxLength={1000}
            />

          </div>


          {/* CATEGORY */}

          <div className="goal-form-grid">

            <div className="form-group">

              <label htmlFor="goal-category">
                Area
              </label>

              <select
                id="goal-category"
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value
                  )
                }
              >
                {CATEGORIES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label htmlFor="goal-deadline">
                Target date
              </label>

              <input
                id="goal-deadline"
                type="date"
                value={deadline}
                onChange={(event) =>
                  setDeadline(
                    event.target.value
                  )
                }
              />

            </div>

          </div>


          {/* ACTIONS */}

          <div className="goal-form-actions">

            <button
              type="submit"
              className="primary-button"
              disabled={!title.trim()}
            >
              {editingGoalId !== null
                ? "Save Changes"
                : "+ Create Goal"}
            </button>

            {editingGoalId !== null && (
              <button
                type="button"
                className="secondary-button"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </section>


      {/* =====================================================
          GOALS HEADER
          ===================================================== */}

      <section className="goals-section">

        <div className="goals-section-header">

          <div>

            <p className="eyebrow">
              YOUR DIRECTION
            </p>

            <h2>
              Goals
            </h2>

            <p>
              The outcomes you're intentionally
              working toward.
            </p>

          </div>

          <div className="goals-count">
            {goals.length}
            <span>
              {goals.length === 1
                ? " goal"
                : " goals"}
            </span>
          </div>

        </div>


        {/* =================================================
            EMPTY STATE
            ================================================= */}

        {goals.length === 0 ? (

          <div className="goal-empty-state dashboard-card">

            <div className="empty-icon">
              ◎
            </div>

            <h3>
              Your future starts here.
            </h3>

            <p>
              Create your first meaningful goal
              and turn your vision into something
              you can act on.
            </p>

          </div>

        ) : (

          <div className="goals-grid">

            {goals.map((goal) => {

              const {
                total,
                completed,
                progress,
              } =
                getMilestoneStats(goal);

              const deadlineState =
                getDeadlineState(
                  goal.deadline
                );

              const isCompleted =
                goal.status ===
                "Completed";

              return (

                <article
                  className={`goal-card dashboard-card ${
                    isCompleted
                      ? "goal-card-completed"
                      : ""
                  }`}
                  key={goal.id}
                >

                  {/* =========================================
                      TOP
                      ========================================= */}

                  <div className="goal-card-top">

                    <div className="goal-card-category">

                      <span>
                        {goal.category}
                      </span>

                    </div>

                    <div className="goal-card-actions">

                      <button
                        type="button"
                        onClick={() =>
                          handleEditGoal(
                            goal
                          )
                        }
                        aria-label="Edit goal"
                        title="Edit goal"
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDeleteGoal(
                            goal.id
                          )
                        }
                        aria-label="Delete goal"
                        title="Delete goal"
                      >
                        ×
                      </button>

                    </div>

                  </div>


                  {/* =========================================
                      TITLE
                      ========================================= */}

                  <h3 className="goal-card-title">
                    {goal.title}
                  </h3>


                  {/* =========================================
                      DESCRIPTION
                      ========================================= */}

                  {goal.description && (
                    <p className="goal-card-description">
                      {goal.description}
                    </p>
                  )}


                  {/* =========================================
                      META
                      ========================================= */}

                  <div className="goal-card-meta">

                    <span
                      className={`goal-status ${
                        isCompleted
                          ? "completed"
                          : "active"
                      }`}
                    >
                      <span>
                        {isCompleted
                          ? "✓"
                          : "●"}
                      </span>

                      {goal.status ||
                        "Active"}
                    </span>


                    {goal.deadline && (
                      <span
                        className={`goal-deadline ${deadlineState}`}
                      >
                        <span>
                          ◷
                        </span>

                        {formatDeadline(
                          goal.deadline
                        )}
                      </span>
                    )}

                  </div>


                  {/* =========================================
                      PROGRESS
                      ========================================= */}

                  <div className="goal-progress-section">

                    <div className="goal-progress-header">

                      <div>

                        <span>
                          CURRENT PROGRESS
                        </span>

                        <strong>
                          {progress}%
                        </strong>

                      </div>

                      <div
                        className="goal-progress-circle"
                        style={{
                          "--progress":
                            `${progress}%`,
                        }}
                      >
                        <span>
                          {progress}
                        </span>
                      </div>

                    </div>


                    <div className="goal-progress-track">

                      <div
                        className="goal-progress-fill"
                        style={{
                          width:
                            `${progress}%`,
                        }}
                      />

                    </div>


                    {/* MANUAL PROGRESS */}

                    {total === 0 ? (

                      <div className="manual-progress">

                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={
                            Number(
                              goal.progress ||
                                0
                            )
                          }
                          onChange={(event) =>
                            updateGoal(
                              goal.id,
                              {
                                progress:
                                  Number(
                                    event
                                      .target
                                      .value
                                  ),
                              }
                            )
                          }
                        />

                        <small>
                          Adjust progress manually
                        </small>

                      </div>

                    ) : (

                      <small className="progress-source">
                        {completed}/{total}
                        {" "}
                        milestones completed
                      </small>

                    )}

                  </div>


                  {/* =========================================
                      MILESTONES
                      ========================================= */}

                  <div className="goal-milestones">

                    <div className="milestones-header">

                      <div>

                        <p className="eyebrow">
                          BREAK IT DOWN
                        </p>

                        <h4>
                          Milestones
                        </h4>

                      </div>

                      <span className="milestone-count">
                        {completed}/{total}
                      </span>

                    </div>


                    {/* LIST */}

                    {total === 0 ? (

                      <div className="milestone-empty">

                        <span>
                          +
                        </span>

                        <p>
                          Add milestones to make
                          this goal actionable.
                        </p>

                      </div>

                    ) : (

                      <div className="milestone-list">

                        {goal.milestones.map(
                          (milestone) => (

                            <div
                              className={`milestone-item ${
                                milestone.completed
                                  ? "completed"
                                  : ""
                              }`}
                              key={
                                milestone.id
                              }
                            >

                              <button
                                type="button"
                                className={`milestone-check ${
                                  milestone.completed
                                    ? "checked"
                                    : ""
                                }`}
                                onClick={() =>
                                  toggleMilestone(
                                    goal.id,
                                    milestone.id
                                  )
                                }
                                aria-label={
                                  milestone.completed
                                    ? "Mark milestone incomplete"
                                    : "Complete milestone"
                                }
                              >
                                {milestone.completed
                                  ? "✓"
                                  : ""}
                              </button>


                              <span>
                                {
                                  milestone.title
                                }
                              </span>


                              <button
                                type="button"
                                className="milestone-delete"
                                onClick={() =>
                                  deleteMilestone(
                                    goal.id,
                                    milestone.id
                                  )
                                }
                                aria-label="Delete milestone"
                                title="Delete milestone"
                              >
                                ×
                              </button>

                            </div>

                          )
                        )}

                      </div>

                    )}


                    {/* ADD */}

                    <div className="milestone-add">

                      <input
                        type="text"
                        value={
                          milestoneInputs[
                            goal.id
                          ] || ""
                        }
                        onChange={(event) =>
                          handleMilestoneInputChange(
                            goal.id,
                            event.target.value
                          )
                        }
                        onKeyDown={(event) =>
                          handleMilestoneKeyDown(
                            event,
                            goal.id
                          )
                        }
                        placeholder="Add a milestone..."
                        maxLength={180}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          handleAddMilestone(
                            goal.id
                          )
                        }
                      >
                        + Add
                      </button>

                    </div>

                  </div>


                  {/* =========================================
                      FOOTER ACTION
                      ========================================= */}

                  <div className="goal-card-footer">

                    {isCompleted ? (

                      <button
                        type="button"
                        className="goal-reopen-button"
                        onClick={() =>
                          reopenGoal(
                            goal.id
                          )
                        }
                      >
                        ↻ Reopen Goal
                      </button>

                    ) : (

                      <button
                        type="button"
                        className="goal-complete-button"
                        onClick={() =>
                          completeGoal(
                            goal.id
                          )
                        }
                      >
                        ✓ Mark Complete
                      </button>

                    )}

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </section>

    </div>
  );
}

export default Goals;