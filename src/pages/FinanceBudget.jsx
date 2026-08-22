import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./Finance.css";

const TRANSACTIONS_KEY = "lifeGrowth_finance_transactions";
const BUDGETS_KEY = "lifeGrowth_finance_budgets";

const CATEGORIES = [
  "Food",
  "Transport",
  "Education",
  "Health",
  "Shopping",
  "Bills",
  "Entertainment",
  "Family",
  "Business",
  "Other",
];

const createId = () => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
};

const readStorage = (key, fallback = []) => {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) {
      return fallback;
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    console.error(`Failed to read ${key}:`, error);
    return fallback;
  }
};

const saveStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));

    window.dispatchEvent(
      new CustomEvent("financeDataUpdated")
    );

    return true;
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
    return false;
  }
};

const normalizeBudget = (budget) => ({
  id: budget?.id || createId(),
  category: budget?.category || "Other",
  amount: Math.max(0, Number(budget?.amount) || 0),
  note: budget?.note || "",
  createdAt:
    budget?.createdAt || new Date().toISOString(),
  updatedAt:
    budget?.updatedAt || new Date().toISOString(),
});

const formatMoney = (value) => {
  const amount = Number(value);

  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
};

function FinanceBudget() {
  const [transactions, setTransactions] = useState(() =>
    readStorage(TRANSACTIONS_KEY, [])
  );

  const [budgets, setBudgets] = useState(() =>
    readStorage(BUDGETS_KEY, []).map(normalizeBudget)
  );

  const [showForm, setShowForm] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const [form, setForm] = useState({
    category: "Food",
    amount: "",
    note: "",
  });

  /* =====================================================
     REFRESH FINANCE DATA
  ===================================================== */

  useEffect(() => {
    const refreshData = () => {
      setTransactions(
        readStorage(TRANSACTIONS_KEY, [])
      );

      setBudgets(
        readStorage(BUDGETS_KEY, []).map(
          normalizeBudget
        )
      );
    };

    window.addEventListener(
      "storage",
      refreshData
    );

    window.addEventListener(
      "financeDataUpdated",
      refreshData
    );

    return () => {
      window.removeEventListener(
        "storage",
        refreshData
      );

      window.removeEventListener(
        "financeDataUpdated",
        refreshData
      );
    };
  }, []);

  /* =====================================================
     SAVE BUDGETS
  ===================================================== */

  useEffect(() => {
    saveStorage(BUDGETS_KEY, budgets);
  }, [budgets]);

  /* =====================================================
     EXPENSES BY CATEGORY
  ===================================================== */

  const expensesByCategory = useMemo(() => {
    const result = {};

    CATEGORIES.forEach((category) => {
      result[category] = 0;
    });

    transactions.forEach((transaction) => {
      const type =
        String(transaction?.type || "")
          .toLowerCase();

      if (type !== "expense") {
        return;
      }

      const category =
        transaction?.category || "Other";

      const amount = Math.abs(
        Number(transaction?.amount) || 0
      );

      if (!result[category]) {
        result[category] = 0;
      }

      result[category] += amount;
    });

    return result;
  }, [transactions]);

  /* =====================================================
     BUDGET STATISTICS
  ===================================================== */

  const statistics = useMemo(() => {
    const totalBudget = budgets.reduce(
      (sum, budget) =>
        sum + Number(budget.amount || 0),
      0
    );

    const totalSpent = budgets.reduce(
      (sum, budget) =>
        sum +
        Number(
          expensesByCategory[
            budget.category
          ] || 0
        ),
      0
    );

    const remaining =
      totalBudget - totalSpent;

    const progress =
      totalBudget > 0
        ? Math.min(
            Math.round(
              (totalSpent / totalBudget) *
                100
            ),
            100
          )
        : 0;

    return {
      totalBudget,
      totalSpent,
      remaining,
      progress,
      count: budgets.length,
    };
  }, [budgets, expensesByCategory]);

  /* =====================================================
     FORM
  ===================================================== */

  const resetForm = () => {
    setForm({
      category: "Food",
      amount: "",
      note: "",
    });

    setEditingBudget(null);
    setShowForm(false);
  };

  const openAddForm = () => {
    setEditingBudget(null);

    setForm({
      category: "Food",
      amount: "",
      note: "",
    });

    setShowForm(true);
  };

  const openEditForm = (budget) => {
    setEditingBudget(budget);

    setForm({
      category: budget.category || "Other",
      amount: budget.amount || "",
      note: budget.note || "",
    });

    setShowForm(true);
  };

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =====================================================
     ADD / UPDATE BUDGET
  ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(form.amount);

    if (
      !form.category ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return;
    }

    const now =
      new Date().toISOString();

    if (editingBudget) {
      setBudgets((current) =>
        current.map((budget) =>
          budget.id === editingBudget.id
            ? {
                ...budget,
                category: form.category,
                amount,
                note: form.note.trim(),
                updatedAt: now,
              }
            : budget
        )
      );
    } else {
      const newBudget = {
        id: createId(),
        category: form.category,
        amount,
        note: form.note.trim(),
        createdAt: now,
        updatedAt: now,
      };

      setBudgets((current) => [
        ...current,
        newBudget,
      ]);
    }

    resetForm();
  };

  /* =====================================================
     DELETE BUDGET
  ===================================================== */

  const deleteBudget = (id) => {
    const confirmed = window.confirm(
      "Delete this budget?"
    );

    if (!confirmed) {
      return;
    }

    setBudgets((current) =>
      current.filter(
        (budget) => budget.id !== id
      )
    );
  };

  /* =====================================================
     BUDGET STATUS
  ===================================================== */

  const getBudgetStatus = (
    budgetAmount,
    spent
  ) => {
    if (budgetAmount <= 0) {
      return {
        label: "No Budget",
        className: "neutral",
      };
    }

    const percentage =
      (spent / budgetAmount) * 100;

    if (percentage >= 100) {
      return {
        label: "Over Budget",
        className: "danger",
      };
    }

    if (percentage >= 80) {
      return {
        label: "Almost Full",
        className: "warning",
      };
    }

    return {
      label: "On Track",
      className: "success",
    };
  };

  return (
    <div className="page finance-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-header">

        <div>
          <p className="eyebrow">
            FINANCE · BUDGET
          </p>

          <h1>
            Smart Budget
          </h1>

          <p className="dashboard-subtitle">
            Set spending limits, track your
            expenses, and stay in control of
            your money.
          </p>
        </div>

        <div className="finance-header-actions">

          <Link
            to="/finance/transactions"
            className="secondary-button"
          >
            Transactions
          </Link>

          <button
            type="button"
            className="primary-button"
            onClick={openAddForm}
          >
            + Add Budget
          </button>

        </div>

      </div>

      {/* =================================================
          SUMMARY
      ================================================= */}

      <section className="finance-stats-grid">

        <div className="dashboard-card finance-stat-card">

          <span>
            TOTAL BUDGET
          </span>

          <strong>
            {formatMoney(
              statistics.totalBudget
            )}
          </strong>

          <small>
            Across all categories
          </small>

        </div>

        <div className="dashboard-card finance-stat-card">

          <span>
            TOTAL SPENT
          </span>

          <strong>
            {formatMoney(
              statistics.totalSpent
            )}
          </strong>

          <small>
            From transactions
          </small>

        </div>

        <div
          className={`dashboard-card finance-stat-card ${
            statistics.remaining < 0
              ? "finance-stat-danger"
              : ""
          }`}
        >

          <span>
            REMAINING
          </span>

          <strong>
            {formatMoney(
              statistics.remaining
            )}
          </strong>

          <small>
            Budget minus spending
          </small>

        </div>

        <div className="dashboard-card finance-stat-card">

          <span>
            UTILIZATION
          </span>

          <strong>
            {statistics.progress}%
          </strong>

          <small>
            {statistics.count} budget categories
          </small>

        </div>

      </section>

      {/* =================================================
          FORM
      ================================================= */}

      {showForm && (
        <section className="dashboard-card finance-form-card">

          <div className="finance-section-header">

            <div>
              <p className="eyebrow">
                {editingBudget
                  ? "EDIT BUDGET"
                  : "NEW BUDGET"}
              </p>

              <h2>
                {editingBudget
                  ? "Edit Budget"
                  : "Create Budget"}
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
            className="finance-form"
            onSubmit={handleSubmit}
          >

            <div className="finance-form-grid">

              <label>
                <span>
                  Category
                </span>

                <select
                  value={form.category}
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
                  Monthly Budget
                </span>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.amount}
                  onChange={(event) =>
                    updateForm(
                      "amount",
                      event.target.value
                    )
                  }
                  placeholder="e.g. 5000"
                  required
                />
              </label>

            </div>

            <label>
              <span>
                Note
              </span>

              <textarea
                rows={3}
                value={form.note}
                onChange={(event) =>
                  updateForm(
                    "note",
                    event.target.value
                  )
                }
                placeholder="Optional budget note..."
              />
            </label>

            <div className="finance-form-actions">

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
                {editingBudget
                  ? "Save Changes"
                  : "Create Budget"}
              </button>

            </div>

          </form>

        </section>
      )}

      {/* =================================================
          OVERALL PROGRESS
      ================================================= */}

      <section className="dashboard-card large-card">

        <div className="finance-section-header">

          <div>
            <p className="eyebrow">
              BUDGET HEALTH
            </p>

            <h2>
              Overall Spending
            </h2>

            <p>
              Your spending compared with the
              budgets you created.
            </p>
          </div>

          <strong className="finance-progress-number">
            {statistics.progress}%
          </strong>

        </div>

        <div className="finance-budget-progress">

          <div className="finance-budget-progress-track">

            <div
              className={
                statistics.progress >= 100
                  ? "danger"
                  : statistics.progress >= 80
                  ? "warning"
                  : ""
              }
              style={{
                width: `${statistics.progress}%`,
              }}
            />

          </div>

        </div>

        <div className="finance-budget-progress-meta">

          <span>
            Spent{" "}
            <strong>
              {formatMoney(
                statistics.totalSpent
              )}
            </strong>
          </span>

          <span>
            Budget{" "}
            <strong>
              {formatMoney(
                statistics.totalBudget
              )}
            </strong>
          </span>

        </div>

      </section>

      {/* =================================================
          BUDGET LIST
      ================================================= */}

      <section>

        <div className="finance-section-header">

          <div>
            <p className="eyebrow">
              CATEGORY LIMITS
            </p>

            <h2>
              Your Budgets
            </h2>

            <p>
              Each category is automatically
              compared with your transactions.
            </p>
          </div>

          <span>
            {budgets.length} categories
          </span>

        </div>

        {budgets.length === 0 ? (

          <div className="dashboard-card finance-empty-state">

            <div className="finance-empty-icon">
              📊
            </div>

            <h3>
              No budgets yet
            </h3>

            <p>
              Create your first category
              budget to start controlling
              your spending.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={openAddForm}
            >
              + Create Budget
            </button>

          </div>

        ) : (

          <div className="finance-budget-list">

            {budgets.map((budget) => {

              const spent =
                Number(
                  expensesByCategory[
                    budget.category
                  ] || 0
                );

              const budgetAmount =
                Number(budget.amount || 0);

              const percentage =
                budgetAmount > 0
                  ? Math.round(
                      (spent /
                        budgetAmount) *
                        100
                    )
                  : 0;

              const visualPercentage =
                Math.min(
                  Math.max(
                    percentage,
                    0
                  ),
                  100
                );

              const remaining =
                budgetAmount - spent;

              const status =
                getBudgetStatus(
                  budgetAmount,
                  spent
                );

              return (

                <article
                  className="dashboard-card finance-budget-card"
                  key={budget.id}
                >

                  <div className="finance-budget-card-top">

                    <div>

                      <span className="finance-budget-category">
                        {budget.category}
                      </span>

                      <h3>
                        {formatMoney(
                          budgetAmount
                        )}
                      </h3>

                      {budget.note && (
                        <p>
                          {budget.note}
                        </p>
                      )}

                    </div>

                    <div className="finance-budget-actions">

                      <span
                        className={`finance-status ${status.className}`}
                      >
                        {status.label}
                      </span>

                      <button
                        type="button"
                        className="icon-button"
                        onClick={() =>
                          openEditForm(
                            budget
                          )
                        }
                        aria-label="Edit budget"
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="icon-button danger-button"
                        onClick={() =>
                          deleteBudget(
                            budget.id
                          )
                        }
                        aria-label="Delete budget"
                      >
                        ×
                      </button>

                    </div>

                  </div>

                  <div className="finance-budget-numbers">

                    <div>
                      <span>
                        SPENT
                      </span>

                      <strong>
                        {formatMoney(
                          spent
                        )}
                      </strong>
                    </div>

                    <div>
                      <span>
                        REMAINING
                      </span>

                      <strong
                        className={
                          remaining < 0
                            ? "money-expense"
                            : ""
                        }
                      >
                        {formatMoney(
                          remaining
                        )}
                      </strong>
                    </div>

                    <div>
                      <span>
                        USED
                      </span>

                      <strong>
                        {percentage}%
                      </strong>
                    </div>

                  </div>

                  <div className="progress-bar finance-category-progress">

                    <div
                      className={
                        percentage >= 100
                          ? "danger"
                          : percentage >=
                            80
                          ? "warning"
                          : ""
                      }
                      style={{
                        width: `${visualPercentage}%`,
                      }}
                    />

                  </div>

                  <div className="finance-budget-footer">

                    <span>
                      Based on your recorded
                      transactions
                    </span>

                    <Link
                      to="/finance/transactions"
                    >
                      View transactions →
                    </Link>

                  </div>

                </article>

              );
            })}

          </div>

        )}

      </section>

      {/* =================================================
          QUICK INSIGHT
      ================================================= */}

      <section className="dashboard-card finance-summary">

        <div className="finance-summary-icon">
          ✦
        </div>

        <div>

          <p className="eyebrow">
            BUDGET INSIGHT
          </p>

          <h2>
            {statistics.remaining >= 0
              ? "Your spending is within your total budget."
              : "Your spending is above your total budget."}
          </h2>

          <p>
            {statistics.remaining >= 0
              ? `You have ${formatMoney(
                  statistics.remaining
                )} remaining across your current budgets.`
              : `You are ${formatMoney(
                  Math.abs(
                    statistics.remaining
                  )
                )} over your current total budget.`}
          </p>

        </div>

      </section>

    </div>
  );
}

export default FinanceBudget;