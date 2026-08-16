import { useMemo, useState } from "react";
import "./SavingsGoals.css";

const STORAGE_KEY = "lifeGrowth_savingsGoals";

function loadGoals() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function SavingsGoals() {
  const [goals, setGoals] = useState(loadGoals);

  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentSavings, setCurrentSavings] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const [editingId, setEditingId] = useState(null);

  const saveGoals = (newGoals) => {
    setGoals(newGoals);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newGoals)
    );
  };

  const resetForm = () => {
    setName("");
    setTargetAmount("");
    setCurrentSavings("");
    setTargetDate("");
    setEditingId(null);
  };

  // ============================================
  // ADD / UPDATE
  // ============================================

  const handleSubmit = () => {
    const cleanName = name.trim();
    const target = Number(targetAmount);
    const savings = Number(currentSavings);

    if (!cleanName || target <= 0) {
      return;
    }

    const safeSavings = Math.max(
      0,
      Math.min(savings || 0, target)
    );

    if (editingId !== null) {
      const updatedGoals = goals.map((goal) =>
        goal.id === editingId
          ? {
              ...goal,
              name: cleanName,
              targetAmount: target,
              currentSavings: safeSavings,
              targetDate,
              updatedAt: new Date().toISOString(),
            }
          : goal
      );

      saveGoals(updatedGoals);
      resetForm();
      return;
    }

    const newGoal = {
      id: Date.now(),
      name: cleanName,
      targetAmount: target,
      currentSavings: safeSavings,
      targetDate,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    saveGoals([newGoal, ...goals]);
    resetForm();
  };

  // ============================================
  // EDIT
  // ============================================

  const handleEdit = (goal) => {
    setEditingId(goal.id);
    setName(goal.name);
    setTargetAmount(goal.targetAmount);
    setCurrentSavings(goal.currentSavings);
    setTargetDate(goal.targetDate || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ============================================
  // DELETE
  // ============================================

  const handleDelete = (goalId) => {
    const confirmed = window.confirm(
      "Delete this savings goal?"
    );

    if (!confirmed) return;

    saveGoals(
      goals.filter((goal) => goal.id !== goalId)
    );

    if (editingId === goalId) {
      resetForm();
    }
  };

  // ============================================
  // PROGRESS
  // ============================================

  const getProgress = (goal) => {
    if (!goal.targetAmount) return 0;

    return Math.min(
      100,
      Math.round(
        (Number(goal.currentSavings || 0) /
          Number(goal.targetAmount)) *
          100
      )
    );
  };

  // ============================================
  // TOTALS
  // ============================================

  const totalTarget = useMemo(
    () =>
      goals.reduce(
        (sum, goal) =>
          sum + Number(goal.targetAmount || 0),
        0
      ),
    [goals]
  );

  const totalSaved = useMemo(
    () =>
      goals.reduce(
        (sum, goal) =>
          sum + Number(goal.currentSavings || 0),
        0
      ),
    [goals]
  );

  const overallProgress =
    totalTarget === 0
      ? 0
      : Math.min(
          100,
          Math.round(
            (totalSaved / totalTarget) * 100
          )
        );

  const completedGoals = goals.filter(
    (goal) => getProgress(goal) >= 100
  ).length;

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  const formatDate = (date) => {
    if (!date) return "No target date";

    return new Date(date).toLocaleDateString(
      undefined,
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  // ============================================
  // UI
  // ============================================

  return (
    <div className="page savings-goals-page">

      {/* HEADER */}
      <div className="page-header">
        <p className="eyebrow">FINANCE</p>

        <h1>Savings Goals</h1>

        <p className="dashboard-subtitle">
          Turn your financial goals into measurable
          progress.
        </p>
      </div>

      {/* STATS */}
      <div className="dashboard-grid">

        <div className="dashboard-card">
          <span>Total Goals</span>
          <h2>{goals.length}</h2>
          <p>Financial goals</p>
        </div>

        <div className="dashboard-card">
          <span>Total Saved</span>
          <h2>{formatMoney(totalSaved)}</h2>
          <p>Money currently saved</p>
        </div>

        <div className="dashboard-card">
          <span>Total Target</span>
          <h2>{formatMoney(totalTarget)}</h2>
          <p>Amount you want to save</p>
        </div>

        <div className="dashboard-card">
          <span>Overall Progress</span>

          <h2>{overallProgress}%</h2>

          <div className="progress-bar">
            <div
              style={{
                width: `${overallProgress}%`,
              }}
            />
          </div>
        </div>

      </div>

      {/* FORM */}
      <div className="dashboard-card large-card">

        <div className="section-header">
          <div>
            <p className="eyebrow">
              {editingId !== null
                ? "EDIT GOAL"
                : "NEW GOAL"}
            </p>

            <h2>
              {editingId !== null
                ? "Update savings goal"
                : "Create a savings goal"}
            </h2>
          </div>
        </div>

        <div className="savings-goal-form">

          <div className="form-group">
            <label>Goal Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Example: New Laptop"
            />
          </div>

          <div className="savings-form-row">

            <div className="form-group">
              <label>Target Amount</label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={targetAmount}
                onChange={(event) =>
                  setTargetAmount(
                    event.target.value
                  )
                }
                placeholder="5000"
              />
            </div>

            <div className="form-group">
              <label>Current Savings</label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={currentSavings}
                onChange={(event) =>
                  setCurrentSavings(
                    event.target.value
                  )
                }
                placeholder="1000"
              />
            </div>

            <div className="form-group">
              <label>Target Date</label>

              <input
                type="date"
                value={targetDate}
                onChange={(event) =>
                  setTargetDate(
                    event.target.value
                  )
                }
              />
            </div>

          </div>

          <div className="savings-form-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleSubmit}
            >
              {editingId !== null
                ? "✓ Update Goal"
                : "+ Add Goal"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </div>
      </div>

      {/* GOALS */}
      <div className="dashboard-card large-card">

        <div className="section-header">
          <div>
            <p className="eyebrow">
              YOUR GOALS
            </p>

            <h2>My Savings Goals</h2>
          </div>

          <span>
            {completedGoals}/{goals.length}
          </span>
        </div>

        {goals.length === 0 ? (
          <div className="empty-state">
            <h3>No savings goals yet</h3>

            <p>
              Create your first financial goal above.
            </p>
          </div>
        ) : (
          <div className="savings-goals-list">

            {goals.map((goal) => {
              const progress = getProgress(goal);

              const remaining = Math.max(
                Number(goal.targetAmount) -
                  Number(goal.currentSavings),
                0
              );

              return (
                <article
                  className={`savings-goal-item ${
                    progress >= 100
                      ? "goal-completed"
                      : ""
                  }`}
                  key={goal.id}
                >

                  <div className="savings-goal-header">

                    <div>
                      <h3>{goal.name}</h3>

                      <div className="savings-goal-meta">
                        <span>
                          Target:{" "}
                          {formatMoney(
                            goal.targetAmount
                          )}
                        </span>

                        <span>
                          {formatDate(
                            goal.targetDate
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="goal-actions">

                      <button
                        type="button"
                        className="edit-button"
                        onClick={() =>
                          handleEdit(goal)
                        }
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDelete(goal.id)
                        }
                        aria-label="Delete goal"
                      >
                        ×
                      </button>

                    </div>

                  </div>

                  <div className="goal-money-row">

                    <div>
                      <span>Saved</span>
                      <strong>
                        {formatMoney(
                          goal.currentSavings
                        )}
                      </strong>
                    </div>

                    <div>
                      <span>Remaining</span>
                      <strong>
                        {formatMoney(remaining)}
                      </strong>
                    </div>

                    <div>
                      <span>Progress</span>
                      <strong>
                        {progress}%
                      </strong>
                    </div>

                  </div>

                  <div className="goal-progress">
                    <div
                      style={{
                        width: `${progress}%`,
                      }}
                    />
                  </div>

                  {progress >= 100 && (
                    <div className="goal-success">
                      🎉 Goal completed!
                    </div>
                  )}

                </article>
              );
            })}

          </div>
        )}

      </div>

      {/* SUMMARY */}
      <div className="dashboard-card">

        <p className="eyebrow">
          SAVINGS SUMMARY
        </p>

        <h2>
          {goals.length === 0
            ? "Start building your financial future."
            : overallProgress >= 100
            ? "Excellent! All savings targets reached. 🎉"
            : overallProgress >= 75
            ? "You're close. Keep saving."
            : overallProgress >= 50
            ? "Good progress. Stay consistent."
            : "Start small and build your savings."}
        </h2>

        <p>
          {completedGoals} of {goals.length} goals
          completed.
        </p>

      </div>

    </div>
  );
}

export default SavingsGoals;