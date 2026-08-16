import { useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./Budget.css";

const BUDGET_STORAGE_KEY = "lifeGrowth_budgets";
const TRANSACTION_STORAGE_KEY = "lifeGrowth_transactions";

const DEFAULT_CATEGORIES = [
  "Food",
  "Transport",
  "Education",
  "Bills",
  "Shopping",
  "Health",
  "Entertainment",
  "Other",
];

function Budget() {
  const { t } = useLanguage();
  // =====================================================
  // LOAD BUDGETS
  // =====================================================

  const [budgets, setBudgets] = useState(() => {
    try {
      const saved = localStorage.getItem(
        BUDGET_STORAGE_KEY
      );

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // =====================================================
  // LOAD TRANSACTIONS
  // =====================================================

  const [transactions] = useState(() => {
    try {
      const saved = localStorage.getItem(
        TRANSACTION_STORAGE_KEY
      );

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // =====================================================
  // FORM
  // =====================================================

  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");

  // =====================================================
  // MONTH
  // =====================================================

  const [selectedMonth, setSelectedMonth] = useState(() => {
    return new Date().toISOString().slice(0, 7);
  });

  // =====================================================
  // EDIT
  // =====================================================

  const [editingId, setEditingId] = useState(null);

  // =====================================================
  // SAVE
  // =====================================================

  const saveBudgets = (newBudgets) => {
    setBudgets(newBudgets);

    localStorage.setItem(
      BUDGET_STORAGE_KEY,
      JSON.stringify(newBudgets)
    );
  };

  // =====================================================
  // ADD / UPDATE BUDGET
  // =====================================================

  const handleSubmit = () => {
    const numericAmount = Number(amount);

    if (!category || numericAmount <= 0) {
      return;
    }

    // UPDATE
    if (editingId !== null) {
      const updated = budgets.map((budget) =>
        budget.id === editingId
          ? {
              ...budget,
              category,
              amount: numericAmount,
              month: selectedMonth,
            }
          : budget
      );

      saveBudgets(updated);

      setEditingId(null);
      setAmount("");

      return;
    }

    // CHECK DUPLICATE CATEGORY
    const existingBudget = budgets.find(
      (budget) =>
        budget.category === category &&
        budget.month === selectedMonth
    );

    if (existingBudget) {
      const updated = budgets.map((budget) =>
        budget.id === existingBudget.id
          ? {
              ...budget,
              amount: numericAmount,
            }
          : budget
      );

      saveBudgets(updated);

      setAmount("");

      return;
    }

    // CREATE
    const newBudget = {
      id: Date.now(),
      category,
      amount: numericAmount,
      month: selectedMonth,
      createdAt: new Date().toISOString(),
    };

    saveBudgets([
      newBudget,
      ...budgets,
    ]);

    setAmount("");
  };

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (budget) => {
    setEditingId(budget.id);
    setCategory(budget.category);
    setAmount(String(budget.amount));
    setSelectedMonth(budget.month);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = (budgetId) => {
    const confirmed = window.confirm(
      "Delete this budget?"
    );

    if (!confirmed) {
      return;
    }

    const updated = budgets.filter(
      (budget) => budget.id !== budgetId
    );

    saveBudgets(updated);

    if (editingId === budgetId) {
      setEditingId(null);
      setAmount("");
    }
  };

  // =====================================================
  // CURRENT MONTH BUDGETS
  // =====================================================

  const monthBudgets = useMemo(() => {
    return budgets.filter(
      (budget) =>
        budget.month === selectedMonth
    );
  }, [budgets, selectedMonth]);

  // =====================================================
  // CURRENT MONTH TRANSACTIONS
  // =====================================================

  const monthTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const transactionDate =
        transaction.date || transaction.createdAt;

      if (!transactionDate) {
        return false;
      }

      return transactionDate.startsWith(
        selectedMonth
      );
    });
  }, [transactions, selectedMonth]);

  // =====================================================
  // EXPENSE BY CATEGORY
  // =====================================================

  const getCategorySpent = (categoryName) => {
    return monthTransactions
      .filter(
        (transaction) =>
          transaction.type === "expense" &&
          transaction.category === categoryName
      )
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount || 0),
        0
      );
  };

  // =====================================================
  // TOTAL BUDGET
  // =====================================================

  const totalBudget = monthBudgets.reduce(
    (total, budget) =>
      total + Number(budget.amount || 0),
    0
  );

  // =====================================================
  // TOTAL SPENT
  // =====================================================

  const totalSpent = monthBudgets.reduce(
    (total, budget) =>
      total +
      getCategorySpent(budget.category),
    0
  );

  // =====================================================
  // REMAINING
  // =====================================================

  const remaining = totalBudget - totalSpent;

  // =====================================================
  // USAGE
  // =====================================================

  const usage =
    totalBudget === 0
      ? 0
      : Math.round(
          (totalSpent / totalBudget) * 100
        );

  // =====================================================
  // MONTH FORMAT
  // =====================================================

  const formattedMonth = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
  });

  // =====================================================
  // CURRENCY
  // =====================================================

  const formatMoney = (value) => {
    return `${Number(value || 0).toLocaleString()} ETB`;
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="page budget-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="page-header">

        <p className="eyebrow">
          FINANCE
        </p>

        <h1>
          Budget
        </h1>

        <p className="dashboard-subtitle">
          Plan your spending and stay in control
          of your money.
        </p>

      </div>


      {/* =================================================
          MONTH SELECTOR
          ================================================= */}

      <div className="dashboard-card budget-month-card">

        <div className="section-header">

          <div>
            <p className="eyebrow">
              BUDGET PERIOD
            </p>

            <h2>
              {formattedMonth}
            </h2>
          </div>

          <input
            type="month"
            value={selectedMonth}
            onChange={(event) =>
              setSelectedMonth(
                event.target.value
              )
            }
          />

        </div>

      </div>


      {/* =================================================
          STATISTICS
          ================================================= */}

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <span>
            Total Budget
          </span>

          <h2>
            {formatMoney(totalBudget)}
          </h2>

          <p>
            Planned spending
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Total Spent
          </span>

          <h2>
            {formatMoney(totalSpent)}
          </h2>

          <p>
            Expenses this month
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Remaining
          </span>

          <h2 className={
            remaining < 0
              ? "budget-danger"
              : ""
          }>
            {formatMoney(remaining)}
          </h2>

          <p>
            Available budget
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Budget Used
          </span>

          <h2>
            {usage}%
          </h2>

          <div className="progress-bar">

            <div
              style={{
                width: `${Math.min(
                  usage,
                  100
                )}%`,
              }}
            />

          </div>

        </div>

      </div>


      {/* =================================================
          ADD BUDGET
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {editingId !== null
                ? "EDIT BUDGET"
                : "NEW BUDGET"}
            </p>

            <h2>
              {editingId !== null
                ? "Update category budget"
                : "Set a category budget"}
            </h2>

          </div>

        </div>


        <div className="budget-form">

          <div className="form-group">

            <label>
              Category
            </label>

            <select
              value={category}
              onChange={(event) =>
                setCategory(
                  event.target.value
                )
              }
            >

              {DEFAULT_CATEGORIES.map(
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

            <label>
              Monthly Amount
            </label>

            <input
              type="number"
              min="0"
              value={amount}
              onChange={(event) =>
                setAmount(
                  event.target.value
                )
              }
              placeholder="Example: 5000"
            />

          </div>


          <button
            type="button"
            className="primary-button"
            onClick={handleSubmit}
          >
            {editingId !== null
              ? "✓ Update Budget"
              : "+ Add Budget"}
          </button>


          {editingId !== null && (

            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setEditingId(null);
                setAmount("");
              }}
            >
              Cancel
            </button>

          )}

        </div>

      </div>


      {/* =================================================
          CATEGORY BUDGETS
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              CATEGORY BUDGETS
            </p>

            <h2>
              {formattedMonth} Spending Plan
            </h2>

          </div>

          <span>
            {monthBudgets.length} categories
          </span>

        </div>


        {monthBudgets.length === 0 ? (

          <div className="empty-state">

            <h3>
              No budgets yet
            </h3>

            <p>
              Add your first category budget
              above.
            </p>

          </div>

        ) : (

          <div className="budget-list">

            {monthBudgets.map((budget) => {

              const spent =
                getCategorySpent(
                  budget.category
                );

              const budgetAmount =
                Number(
                  budget.amount || 0
                );

              const percentage =
                budgetAmount === 0
                  ? 0
                  : Math.round(
                      (spent /
                        budgetAmount) *
                        100
                    );

              const categoryRemaining =
                budgetAmount - spent;

              const status =
                percentage >= 100
                  ? "danger"
                  : percentage >= 75
                  ? "warning"
                  : "normal";

              return (

                <div
                  className={`budget-item ${status}`}
                  key={budget.id}
                >

                  <div className="budget-item-header">

                    <div>

                      <h3>
                        {budget.category}
                      </h3>

                      <p>
                        {formatMoney(spent)}
                        {" "}spent of{" "}
                        {formatMoney(
                          budgetAmount
                        )}
                      </p>

                    </div>


                    <div className="budget-item-actions">

                      <button
                        type="button"
                        className="edit-button"
                        onClick={() =>
                          handleEdit(
                            budget
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDelete(
                            budget.id
                          )
                        }
                      >
                        ×
                      </button>

                    </div>

                  </div>


                  <div className="budget-progress-header">

                    <span>
                      {percentage}%
                    </span>

                    <strong>
                      {formatMoney(
                        categoryRemaining
                      )}
                      {" "}remaining
                    </strong>

                  </div>


                  <div className="progress-bar">

                    <div
                      style={{
                        width: `${Math.min(
                          percentage,
                          100
                        )}%`,
                      }}
                    />

                  </div>


                  <div className="budget-status">

                    {percentage >= 100
                      ? "⚠ Budget exceeded"
                      : percentage >= 75
                      ? "⚠ Approaching limit"
                      : "✓ Within budget"}

                  </div>

                </div>

              );
            })}

          </div>

        )}

      </div>


      {/* =================================================
          SUMMARY
          ================================================= */}

      <div className="dashboard-card">

        <p className="eyebrow">
          BUDGET SUMMARY
        </p>

        <h2>

          {totalBudget === 0
            ? "Create your first budget."
            : usage >= 100
            ? "Your budget has been exceeded."
            : usage >= 75
            ? "You're approaching your budget limit."
            : "Your spending is under control. Keep going."}

        </h2>

        <p>
          {formatMoney(totalSpent)}
          {" "}spent from{" "}
          {formatMoney(totalBudget)}
          {" "}planned this month.
        </p>

      </div>

    </div>
  );
}

export default Budget;