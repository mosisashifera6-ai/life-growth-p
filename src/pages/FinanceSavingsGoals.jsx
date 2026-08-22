import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./FinanceSavingsGoals.css";

const SAVINGS_KEY = "lifeGrowth_savingsGoals";

const CATEGORIES = [
  "Emergency Fund",
  "Education",
  "Technology",
  "Travel",
  "Business",
  "Family",
  "Home",
  "Vehicle",
  "Personal",
  "Other",
];

const getToday = () =>
  new Date().toISOString().slice(0, 10);

function createId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function safeNumber(value) {
  const number = Number(value);

  return Number.isFinite(number)
    ? Math.max(0, number)
    : 0;
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeNumber(value));
}

function loadGoals() {
  try {
    const saved =
      localStorage.getItem(SAVINGS_KEY);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed
      : [];
  } catch (error) {
    console.error(
      "Failed to load savings goals:",
      error
    );

    return [];
  }
}

function normalizeGoal(goal) {
  const target = safeNumber(
    goal?.targetAmount ??
      goal?.goalAmount ??
      goal?.target
  );

  const saved = Math.min(
    safeNumber(
      goal?.savedAmount ??
        goal?.currentSavings ??
        goal?.currentAmount
    ),
    target || Infinity
  );

  return {
    id: goal?.id || createId(),
    name:
      goal?.name ||
      goal?.title ||
      "Savings Goal",
    description:
      goal?.description ||
      goal?.note ||
      "",
    targetAmount: target,
    savedAmount: saved,
    category:
      goal?.category || "Other",
    deadline:
      goal?.deadline ||
      goal?.targetDate ||
      "",
    createdAt:
      goal?.createdAt ||
      new Date().toISOString(),
    updatedAt:
      goal?.updatedAt ||
      new Date().toISOString(),
  };
}

function FinanceSavingsGoals() {
  const [goals, setGoals] = useState(
    () => loadGoals().map(normalizeGoal)
  );

  const [showForm, setShowForm] =
    useState(false);

  const [editingGoal, setEditingGoal] =
    useState(null);

  const [showAddMoney, setShowAddMoney] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [filterCategory, setFilterCategory] =
    useState("All");

  const [form, setForm] = useState({
    name: "",
    description: "",
    targetAmount: "",
    savedAmount: "",
    category: "Other",
    deadline: "",
  });

  const [moneyAmount, setMoneyAmount] =
    useState("");

  /* =====================================================
     SAVE
  ===================================================== */

  useEffect(() => {
    try {
      localStorage.setItem(
        SAVINGS_KEY,
        JSON.stringify(goals)
      );

      window.dispatchEvent(
        new Event("financeDataUpdated")
      );
    } catch (error) {
      console.error(
        "Failed to save savings goals:",
        error
      );
    }
  }, [goals]);

  /* =====================================================
     STATISTICS
  ===================================================== */

  const statistics = useMemo(() => {
    const totalTarget = goals.reduce(
      (sum, goal) =>
        sum + safeNumber(goal.targetAmount),
      0
    );

    const totalSaved = goals.reduce(
      (sum, goal) =>
        sum + safeNumber(goal.savedAmount),
      0
    );

    const remaining = Math.max(
      totalTarget - totalSaved,
      0
    );

    const progress =
      totalTarget > 0
        ? Math.min(
            Math.round(
              (totalSaved / totalTarget) * 100
            ),
            100
          )
        : 0;

    const completed = goals.filter(
      (goal) =>
        goal.targetAmount > 0 &&
        goal.savedAmount >=
          goal.targetAmount
    ).length;

    return {
      totalTarget,
      totalSaved,
      remaining,
      progress,
      completed,
      active: goals.length - completed,
    };
  }, [goals]);

  /* =====================================================
     FILTER
  ===================================================== */

  const filteredGoals = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return goals.filter((goal) => {
      const matchesSearch =
        !query ||
        goal.name
          .toLowerCase()
          .includes(query) ||
        goal.category
          .toLowerCase()
          .includes(query) ||
        goal.description
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        filterCategory === "All" ||
        goal.category === filterCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [
    goals,
    search,
    filterCategory,
  ]);

  /* =====================================================
     FORM
  ===================================================== */

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      targetAmount: "",
      savedAmount: "",
      category: "Other",
      deadline: "",
    });

    setEditingGoal(null);
    setShowForm(false);
  };

  const updateForm = (
    field,
    value
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =====================================================
     OPEN ADD
  ===================================================== */

  const openAddForm = () => {
    setEditingGoal(null);

    setForm({
      name: "",
      description: "",
      targetAmount: "",
      savedAmount: "",
      category: "Other",
      deadline: "",
    });

    setShowForm(true);
  };

  /* =====================================================
     ADD / UPDATE
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    const name =
      form.name.trim();

    const targetAmount =
      safeNumber(form.targetAmount);

    const savedAmount = Math.min(
      safeNumber(form.savedAmount),
      targetAmount
    );

    if (!name || targetAmount <= 0) {
      return;
    }

    const now =
      new Date().toISOString();

    if (editingGoal) {
      setGoals((current) =>
        current.map((goal) =>
          goal.id === editingGoal.id
            ? {
                ...goal,
                name,
                description:
                  form.description.trim(),
                targetAmount,
                savedAmount,
                category:
                  form.category,
                deadline:
                  form.deadline,
                updatedAt: now,
              }
            : goal
        )
      );
    } else {
      const newGoal = {
        id: createId(),
        name,
        description:
          form.description.trim(),
        targetAmount,
        savedAmount,
        category:
          form.category,
        deadline:
          form.deadline,
        createdAt: now,
        updatedAt: now,
      };

      setGoals((current) => [
        newGoal,
        ...current,
      ]);
    }

    resetForm();
  };

  /* =====================================================
     EDIT
  ===================================================== */

  const editGoal = (goal) => {
    setEditingGoal(goal);

    setForm({
      name: goal.name || "",
      description:
        goal.description || "",
      targetAmount:
        goal.targetAmount || "",
      savedAmount:
        goal.savedAmount || "",
      category:
        goal.category || "Other",
      deadline:
        goal.deadline || "",
    });

    setShowForm(true);
  };

  /* =====================================================
     DELETE
  ===================================================== */

  const deleteGoal = (id) => {
    const confirmed =
      window.confirm(
        "Delete this savings goal?"
      );

    if (!confirmed) {
      return;
    }

    setGoals((current) =>
      current.filter(
        (goal) => goal.id !== id
      )
    );
  };

  /* =====================================================
     ADD MONEY
  ===================================================== */

  const openAddMoney = (goal) => {
    setShowAddMoney(goal);
    setMoneyAmount("");
  };

  const closeAddMoney = () => {
    setShowAddMoney(null);
    setMoneyAmount("");
  };

  const handleAddMoney = (event) => {
    event.preventDefault();

    const amount =
      safeNumber(moneyAmount);

    if (
      !showAddMoney ||
      amount <= 0
    ) {
      return;
    }

    setGoals((current) =>
      current.map((goal) => {
        if (
          goal.id !==
          showAddMoney.id
        ) {
          return goal;
        }

        const newSavedAmount =
          Math.min(
            goal.savedAmount +
              amount,
            goal.targetAmount
          );

        return {
          ...goal,
          savedAmount:
            newSavedAmount,
          updatedAt:
            new Date().toISOString(),
        };
      })
    );

    closeAddMoney();
  };

  /* =====================================================
     REMOVE MONEY
  ===================================================== */

  const removeMoney = (goal) => {
    const amount = window.prompt(
      "How much money do you want to remove?",
      "0"
    );

    if (amount === null) {
      return;
    }

    const value =
      safeNumber(amount);

    if (value <= 0) {
      return;
    }

    setGoals((current) =>
      current.map((item) =>
        item.id === goal.id
          ? {
              ...item,
              savedAmount:
                Math.max(
                  item.savedAmount -
                    value,
                  0
                ),
              updatedAt:
                new Date().toISOString(),
            }
          : item
      )
    );
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="page savings-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <section className="savings-hero">

        <div>
          <p className="eyebrow">
            FINANCE · SAVINGS
          </p>

          <h1>
            Turn your goals into
            <span> progress.</span>
          </h1>

          <p className="savings-hero-text">
            Create meaningful financial goals,
            track every birr you save, and
            build your future one step at a time.
          </p>
        </div>

        <div className="savings-hero-icon">
          🎯
        </div>

      </section>

      {/* =================================================
          TOP ACTIONS
      ================================================= */}

      <div className="savings-toolbar">

        <Link
          to="/finance"
          className="secondary-button"
        >
          ← Finance
        </Link>

        <button
          type="button"
          className="primary-button"
          onClick={openAddForm}
        >
          + Create Savings Goal
        </button>

      </div>

      {/* =================================================
          STATS
      ================================================= */}

      <section className="savings-stats-grid">

        <div className="dashboard-card savings-stat">

          <span>
            TOTAL SAVED
          </span>

          <strong>
            {formatMoney(
              statistics.totalSaved
            )}
          </strong>

          <small>
            Money currently saved
          </small>

        </div>

        <div className="dashboard-card savings-stat">

          <span>
            TOTAL TARGET
          </span>

          <strong>
            {formatMoney(
              statistics.totalTarget
            )}
          </strong>

          <small>
            Combined goal targets
          </small>

        </div>

        <div className="dashboard-card savings-stat">

          <span>
            REMAINING
          </span>

          <strong>
            {formatMoney(
              statistics.remaining
            )}
          </strong>

          <small>
            Still needed
          </small>

        </div>

        <div className="dashboard-card savings-stat">

          <span>
            OVERALL PROGRESS
          </span>

          <strong>
            {statistics.progress}%
          </strong>

          <small>
            {statistics.completed} completed
          </small>

        </div>

      </section>

      {/* =================================================
          OVERALL PROGRESS
      ================================================= */}

      <section className="dashboard-card savings-overall-card">

        <div className="savings-overall-header">

          <div>
            <p className="eyebrow">
              YOUR PROGRESS
            </p>

            <h2>
              Overall Savings Progress
            </h2>
          </div>

          <strong>
            {statistics.progress}%
          </strong>

        </div>

        <div className="savings-progress-track">

          <div
            className="savings-progress-fill"
            style={{
              width:
                `${statistics.progress}%`,
            }}
          />

        </div>

        <div className="savings-overall-meta">

          <span>
            {formatMoney(
              statistics.totalSaved
            )} saved
          </span>

          <span>
            {formatMoney(
              statistics.remaining
            )} remaining
          </span>

        </div>

      </section>

      {/* =================================================
          FORM
      ================================================= */}

      {showForm && (
        <section className="dashboard-card savings-form-card">

          <div className="savings-form-header">

            <div>
              <p className="eyebrow">
                {editingGoal
                  ? "EDIT GOAL"
                  : "NEW GOAL"}
              </p>

              <h2>
                {editingGoal
                  ? "Edit Savings Goal"
                  : "Create Savings Goal"}
              </h2>
            </div>

            <button
              type="button"
              className="icon-button"
              onClick={resetForm}
            >
              ×
            </button>

          </div>

          <form
            onSubmit={handleSubmit}
            className="savings-form"
          >

            <div className="savings-form-grid">

              <label>
                <span>
                  Goal Name
                </span>

                <input
                  type="text"
                  value={form.name}
                  onChange={(event) =>
                    updateForm(
                      "name",
                      event.target.value
                    )
                  }
                  placeholder="e.g. New Laptop"
                  required
                />
              </label>

              <label>
                <span>
                  Target Amount
                </span>

                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={
                    form.targetAmount
                  }
                  onChange={(event) =>
                    updateForm(
                      "targetAmount",
                      event.target.value
                    )
                  }
                  placeholder="50000"
                  required
                />
              </label>

              <label>
                <span>
                  Already Saved
                </span>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={
                    form.savedAmount
                  }
                  onChange={(event) =>
                    updateForm(
                      "savedAmount",
                      event.target.value
                    )
                  }
                  placeholder="0"
                />
              </label>

              <label>
                <span>
                  Category
                </span>

                <select
                  value={
                    form.category
                  }
                  onChange={(event) =>
                    updateForm(
                      "category",
                      event.target.value
                    )
                  }
                >
                  {CATEGORIES.map(
                    (category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    )
                  )}
                </select>
              </label>

              <label>
                <span>
                  Target Date
                </span>

                <input
                  type="date"
                  min={getToday()}
                  value={
                    form.deadline
                  }
                  onChange={(event) =>
                    updateForm(
                      "deadline",
                      event.target.value
                    )
                  }
                />
              </label>

            </div>

            <label>
              <span>
                Description
              </span>

              <textarea
                rows="4"
                value={
                  form.description
                }
                onChange={(event) =>
                  updateForm(
                    "description",
                    event.target.value
                  )
                }
                placeholder="Why is this goal important to you?"
              />
            </label>

            <div className="savings-form-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                {editingGoal
                  ? "Save Changes"
                  : "Create Goal"}
              </button>

            </div>

          </form>

        </section>
      )}

      {/* =================================================
          FILTERS
      ================================================= */}

      <section className="dashboard-card savings-filter-card">

        <div className="savings-filters">

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            placeholder="Search savings goals..."
          />

          <select
            value={filterCategory}
            onChange={(event) =>
              setFilterCategory(
                event.target.value
              )
            }
          >
            <option value="All">
              All Categories
            </option>

            {CATEGORIES.map(
              (category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              )
            )}
          </select>

        </div>

      </section>

      {/* =================================================
          GOALS
      ================================================= */}

      <section>

        <div className="savings-section-header">

          <div>
            <p className="eyebrow">
              YOUR GOALS
            </p>

            <h2>
              Savings Goals
            </h2>

            <p>
              Track your financial targets
              and build progress consistently.
            </p>
          </div>

          <span>
            {filteredGoals.length} goals
          </span>

        </div>

        {filteredGoals.length === 0 ? (

          <div className="dashboard-card savings-empty">

            <div className="savings-empty-icon">
              🎯
            </div>

            <h3>
              No savings goals yet
            </h3>

            <p>
              Create your first goal and
              start turning your plans into
              measurable progress.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={openAddForm}
            >
              + Create First Goal
            </button>

          </div>

        ) : (

          <div className="savings-goals-grid">

            {filteredGoals.map(
              (goal) => {

                const target =
                  safeNumber(
                    goal.targetAmount
                  );

                const saved =
                  safeNumber(
                    goal.savedAmount
                  );

                const progress =
                  target > 0
                    ? Math.min(
                        Math.round(
                          (saved /
                            target) *
                            100
                        ),
                        100
                      )
                    : 0;

                const completed =
                  progress >= 100;

                return (
                  <article
                    className={`dashboard-card savings-goal-card ${
                      completed
                        ? "completed"
                        : ""
                    }`}
                    key={goal.id}
                  >

                    <div className="savings-goal-top">

                      <div className="savings-goal-category">
                        {goal.category}
                      </div>

                      <div className="savings-goal-actions">

                        <button
                          type="button"
                          onClick={() =>
                            editGoal(goal)
                          }
                          aria-label="Edit goal"
                        >
                          ✎
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            deleteGoal(
                              goal.id
                            )
                          }
                          aria-label="Delete goal"
                        >
                          ×
                        </button>

                      </div>

                    </div>

                    <div className="savings-goal-title">

                      <div className="savings-goal-icon">
                        {completed
                          ? "✓"
                          : "🎯"}
                      </div>

                      <div>
                        <h3>
                          {goal.name}
                        </h3>

                        {goal.description && (
                          <p>
                            {
                              goal.description
                            }
                          </p>
                        )}
                      </div>

                    </div>

                    <div className="savings-goal-amounts">

                      <div>
                        <span>
                          SAVED
                        </span>

                        <strong>
                          {formatMoney(
                            saved
                          )}
                        </strong>
                      </div>

                      <div>
                        <span>
                          TARGET
                        </span>

                        <strong>
                          {formatMoney(
                            target
                          )}
                        </strong>
                      </div>

                    </div>

                    <div className="savings-goal-progress">

                      <div className="savings-progress-track">

                        <div
                          className="savings-progress-fill"
                          style={{
                            width:
                              `${progress}%`,
                          }}
                        />

                      </div>

                      <div className="savings-progress-meta">

                        <span>
                          {progress}%
                        </span>

                        <span>
                          {formatMoney(
                            Math.max(
                              target -
                                saved,
                              0
                            )
                          )}{" "}
                          remaining
                        </span>

                      </div>

                    </div>

                    {goal.deadline && (
                      <div className="savings-goal-deadline">
                        <span>
                          Target date
                        </span>

                        <strong>
                          {goal.deadline}
                        </strong>
                      </div>
                    )}

                    <div className="savings-goal-buttons">

                      {!completed && (
                        <button
                          type="button"
                          className="primary-button"
                          onClick={() =>
                            openAddMoney(
                              goal
                            )
                          }
                        >
                          + Add Money
                        </button>
                      )}

                      {saved > 0 && (
                        <button
                          type="button"
                          className="secondary-button"
                          onClick={() =>
                            removeMoney(
                              goal
                            )
                          }
                        >
                          Remove
                        </button>
                      )}

                    </div>

                  </article>
                );
              }
            )}

          </div>

        )}

      </section>

      {/* =================================================
          ADD MONEY MODAL
      ================================================= */}

      {showAddMoney && (
        <div
          className="savings-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeAddMoney();
            }
          }}
        >

          <div className="savings-modal">

            <div className="savings-modal-header">

              <div>
                <p className="eyebrow">
                  SAVINGS
                </p>

                <h2>
                  Add Money
                </h2>

                <p>
                  {showAddMoney.name}
                </p>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={
                  closeAddMoney
                }
              >
                ×
              </button>

            </div>

            <div className="savings-modal-summary">

              <div>
                <span>
                  CURRENT
                </span>

                <strong>
                  {formatMoney(
                    showAddMoney.savedAmount
                  )}
                </strong>
              </div>

              <div>
                <span>
                  TARGET
                </span>

                <strong>
                  {formatMoney(
                    showAddMoney.targetAmount
                  )}
                </strong>
              </div>

            </div>

            <form
              onSubmit={
                handleAddMoney
              }
            >

              <label>
                <span>
                  Amount to add
                </span>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={
                    moneyAmount
                  }
                  onChange={(event) =>
                    setMoneyAmount(
                      event.target.value
                    )
                  }
                  placeholder="0.00"
                  autoFocus
                  required
                />
              </label>

              <div className="savings-modal-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={
                    closeAddMoney
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Add Money
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default FinanceSavingsGoals;