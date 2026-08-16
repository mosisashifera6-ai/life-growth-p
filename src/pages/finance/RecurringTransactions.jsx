import { useMemo, useState } from "react";

import "./RecurringTransactions.css";

const STORAGE_KEY = "lifeGrowth_recurring_transactions";

const FREQUENCIES = [
  "Daily",
  "Weekly",
  "Monthly",
  "Yearly",
];

const TYPES = ["Income", "Expense"];

function RecurringTransactions() {
  // =====================================================
  // LOAD DATA
  // =====================================================

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error(
        "Failed to load recurring transactions:",
        error
      );

      return [];
    }
  });

  // =====================================================
  // FORM
  // =====================================================

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");
  const [frequency, setFrequency] = useState("Monthly");
  const [nextDate, setNextDate] = useState("");

  // =====================================================
  // EDIT
  // =====================================================

  const [editingId, setEditingId] = useState(null);

  // =====================================================
  // FILTER
  // =====================================================

  const [filter, setFilter] = useState("all");

  // =====================================================
  // SAVE
  // =====================================================

  const saveTransactions = (newTransactions) => {
    setTransactions(newTransactions);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newTransactions)
    );
  };

  // =====================================================
  // RESET
  // =====================================================

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("Expense");
    setCategory("");
    setFrequency("Monthly");
    setNextDate("");
    setEditingId(null);
  };

  // =====================================================
  // ADD / UPDATE
  // =====================================================

  const handleSubmit = () => {
    const cleanTitle = title.trim();
    const cleanCategory = category.trim();
    const numericAmount = Number(amount);

    if (!cleanTitle) {
      return;
    }

    if (!numericAmount || numericAmount <= 0) {
      return;
    }

    if (!cleanCategory) {
      return;
    }

    if (!nextDate) {
      return;
    }

    // UPDATE
    if (editingId !== null) {
      const updatedTransactions =
        transactions.map((transaction) =>
          transaction.id === editingId
            ? {
                ...transaction,
                title: cleanTitle,
                amount: numericAmount,
                type,
                category: cleanCategory,
                frequency,
                nextDate,
                updatedAt:
                  new Date().toISOString(),
              }
            : transaction
        );

      saveTransactions(updatedTransactions);
      resetForm();

      return;
    }

    // CREATE
    const newTransaction = {
      id: Date.now(),
      title: cleanTitle,
      amount: numericAmount,
      type,
      category: cleanCategory,
      frequency,
      nextDate,
      active: true,
      createdAt:
        new Date().toISOString(),
      updatedAt: null,
    };

    saveTransactions([
      newTransaction,
      ...transactions,
    ]);

    resetForm();
  };

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (transaction) => {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setType(transaction.type);
    setCategory(transaction.category);
    setFrequency(transaction.frequency);
    setNextDate(transaction.nextDate);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = (transactionId) => {
    const confirmed = window.confirm(
      "Delete this recurring transaction?"
    );

    if (!confirmed) {
      return;
    }

    const updatedTransactions =
      transactions.filter(
        (transaction) =>
          transaction.id !== transactionId
      );

    saveTransactions(updatedTransactions);

    if (editingId === transactionId) {
      resetForm();
    }
  };

  // =====================================================
  // TOGGLE ACTIVE
  // =====================================================

  const handleToggleActive = (transaction) => {
    const updatedTransactions =
      transactions.map((item) =>
        item.id === transaction.id
          ? {
              ...item,
              active: !item.active,
            }
          : item
      );

    saveTransactions(updatedTransactions);
  };

  // =====================================================
  // FILTER
  // =====================================================

  const filteredTransactions = useMemo(() => {
    if (filter === "active") {
      return transactions.filter(
        (transaction) =>
          transaction.active
      );
    }

    if (filter === "inactive") {
      return transactions.filter(
        (transaction) =>
          !transaction.active
      );
    }

    if (filter === "income") {
      return transactions.filter(
        (transaction) =>
          transaction.type === "Income"
      );
    }

    if (filter === "expense") {
      return transactions.filter(
        (transaction) =>
          transaction.type === "Expense"
      );
    }

    return transactions;
  }, [transactions, filter]);

  // =====================================================
  // STATISTICS
  // =====================================================

  const activeCount = transactions.filter(
    (transaction) =>
      transaction.active
  ).length;

  const incomeCount = transactions.filter(
    (transaction) =>
      transaction.type === "Income"
  ).length;

  const expenseCount = transactions.filter(
    (transaction) =>
      transaction.type === "Expense"
  ).length;

  const monthlyIncome = transactions
    .filter(
      (transaction) =>
        transaction.active &&
        transaction.type === "Income"
    )
    .reduce(
      (total, transaction) =>
        total +
        Number(transaction.amount || 0),
      0
    );

  const monthlyExpenses = transactions
    .filter(
      (transaction) =>
        transaction.active &&
        transaction.type === "Expense"
    )
    .reduce(
      (total, transaction) =>
        total +
        Number(transaction.amount || 0),
      0
    );

  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (value) => {
    return new Intl.NumberFormat(
      undefined,
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    ).format(Number(value || 0));
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {
    if (!date) {
      return "—";
    }

    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString(
      undefined,
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      }
    );
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="page recurring-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="page-header">

        <p className="eyebrow">
          FINANCE
        </p>

        <h1>
          Recurring Transactions
        </h1>

        <p className="dashboard-subtitle">
          Track bills, subscriptions, salary,
          and other repeating transactions.
        </p>

      </div>


      {/* =================================================
          STATISTICS
          ================================================= */}

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <span>Active</span>

          <h2>
            {activeCount}
          </h2>

          <p>
            Active recurring items
          </p>
        </div>


        <div className="dashboard-card">
          <span>Recurring Income</span>

          <h2>
            {formatMoney(monthlyIncome)}
          </h2>

          <p>
            Active income items
          </p>
        </div>


        <div className="dashboard-card">
          <span>Recurring Expenses</span>

          <h2>
            {formatMoney(monthlyExpenses)}
          </h2>

          <p>
            Active expense items
          </p>
        </div>


        <div className="dashboard-card">
          <span>Net</span>

          <h2
            className={
              monthlyIncome - monthlyExpenses >= 0
                ? "finance-positive"
                : "finance-negative"
            }
          >
            {formatMoney(
              monthlyIncome -
                monthlyExpenses
            )}
          </h2>

          <p>
            Income minus expenses
          </p>
        </div>

      </div>


      {/* =================================================
          FORM
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {editingId !== null
                ? "EDIT RECURRING"
                : "NEW RECURRING"}
            </p>

            <h2>
              {editingId !== null
                ? "Update recurring transaction"
                : "Add recurring transaction"}
            </h2>

          </div>

        </div>


        <div className="recurring-form">

          <div className="recurring-form-grid">

            {/* TITLE */}

            <div className="form-group">

              <label>
                Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(event) =>
                  setTitle(
                    event.target.value
                  )
                }
                placeholder="Example: Internet Bill"
              />

            </div>


            {/* AMOUNT */}

            <div className="form-group">

              <label>
                Amount
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(event) =>
                  setAmount(
                    event.target.value
                  )
                }
                placeholder="0.00"
              />

            </div>


            {/* TYPE */}

            <div className="form-group">

              <label>
                Type
              </label>

              <select
                value={type}
                onChange={(event) =>
                  setType(
                    event.target.value
                  )
                }
              >

                {TYPES.map(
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


            {/* CATEGORY */}

            <div className="form-group">

              <label>
                Category
              </label>

              <input
                type="text"
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value
                  )
                }
                placeholder="Example: Bills"
              />

            </div>


            {/* FREQUENCY */}

            <div className="form-group">

              <label>
                Frequency
              </label>

              <select
                value={frequency}
                onChange={(event) =>
                  setFrequency(
                    event.target.value
                  )
                }
              >

                {FREQUENCIES.map(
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


            {/* NEXT DATE */}

            <div className="form-group">

              <label>
                Next Date
              </label>

              <input
                type="date"
                value={nextDate}
                onChange={(event) =>
                  setNextDate(
                    event.target.value
                  )
                }
              />

            </div>

          </div>


          <div className="recurring-form-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleSubmit}
            >
              {editingId !== null
                ? "✓ Update"
                : "+ Add Recurring"}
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


      {/* =================================================
          LIST
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              SCHEDULED
            </p>

            <h2>
              Recurring Items
            </h2>

          </div>

          <span>
            {filteredTransactions.length}
          </span>

        </div>


        {/* FILTER */}

        <div className="recurring-filters">

          {[
            ["all", "All"],
            ["active", "Active"],
            ["inactive", "Inactive"],
            ["income", "Income"],
            ["expense", "Expense"],
          ].map(
            ([value, label]) => (

              <button
                key={value}
                type="button"
                className={
                  filter === value
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setFilter(value)
                }
              >
                {label}
              </button>

            )
          )}

        </div>


        {/* EMPTY */}

        {filteredTransactions.length === 0 ? (

          <div className="empty-state">

            <h3>
              {transactions.length === 0
                ? "No recurring transactions"
                : "No matching transactions"}
            </h3>

            <p>
              {transactions.length === 0
                ? "Add your first recurring transaction above."
                : "Try another filter."}
            </p>

          </div>

        ) : (

          <div className="recurring-list">

            {filteredTransactions.map(
              (transaction) => (

                <div
                  className={`recurring-item ${
                    transaction.active
                      ? ""
                      : "inactive"
                  }`}
                  key={transaction.id}
                >

                  {/* INFO */}

                  <div className="recurring-info">

                    <div className="recurring-icon">
                      {transaction.type ===
                      "Income"
                        ? "↗"
                        : "↘"}
                    </div>

                    <div>

                      <h3>
                        {transaction.title}
                      </h3>

                      <div className="recurring-meta">

                        <span>
                          {transaction.category}
                        </span>

                        <span>
                          {transaction.frequency}
                        </span>

                        <span>
                          Next:{" "}
                          {formatDate(
                            transaction.nextDate
                          )}
                        </span>

                      </div>

                    </div>

                  </div>


                  {/* AMOUNT */}

                  <div
                    className={`recurring-amount ${
                      transaction.type ===
                      "Income"
                        ? "income"
                        : "expense"
                    }`}
                  >
                    {transaction.type ===
                    "Income"
                      ? "+"
                      : "-"}
                    {formatMoney(
                      transaction.amount
                    )}
                  </div>


                  {/* STATUS */}

                  <button
                    type="button"
                    className={`recurring-status ${
                      transaction.active
                        ? "active"
                        : "inactive"
                    }`}
                    onClick={() =>
                      handleToggleActive(
                        transaction
                      )
                    }
                  >
                    {transaction.active
                      ? "Active"
                      : "Inactive"}
                  </button>


                  {/* ACTIONS */}

                  <div className="recurring-actions">

                    <button
                      type="button"
                      className="edit-button"
                      onClick={() =>
                        handleEdit(
                          transaction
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
                          transaction.id
                        )
                      }
                    >
                      ×
                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>


      {/* =================================================
          SUMMARY
          ================================================= */}

      <div className="dashboard-card">

        <p className="eyebrow">
          RECURRING SUMMARY
        </p>

        <h2>
          {transactions.length === 0
            ? "Automate your financial planning."
            : monthlyIncome >=
              monthlyExpenses
            ? "Your recurring cash flow is positive."
            : "Your recurring expenses are higher than income."}
        </h2>

        <p>
          {incomeCount} income and{" "}
          {expenseCount} expense recurring items
          are being tracked.
        </p>

      </div>

    </div>
  );
}

export default RecurringTransactions;