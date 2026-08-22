import { useEffect, useMemo, useState } from "react";
import "./Finance.css";

import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from "../utils/financeStorage";

// =====================================================
// CONSTANTS
// =====================================================

const CATEGORIES = [
  "Food",
  "Transport",
  "Education",
  "Health",
  "Shopping",
  "Bills",
  "Entertainment",
  "Family",
  "Salary",
  "Business",
  "Other",
];

// =====================================================
// HELPERS
// =====================================================

function getToday() {
  return new Date()
    .toISOString()
    .slice(0, 10);
}

function formatMoney(amount) {
  const value = Number(amount);

  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(
    Number.isFinite(value)
      ? value
      : 0
  );
}

function safeAmount(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return 0;
  }

  return Math.abs(amount);
}

function normalizeType(type) {
  return type === "Income"
    ? "Income"
    : "Expense";
}

function createEmptyForm() {
  return {
    title: "",
    amount: "",
    type: "Expense",
    category: "Other",
    date: getToday(),
    note: "",
  };
}

// =====================================================
// COMPONENT
// =====================================================

function FinanceTransactions() {

  // ===================================================
  // STATE
  // ===================================================

  const [
    transactions,
    setTransactions,
  ] = useState(() =>
    getTransactions()
  );

  const [
    showForm,
    setShowForm,
  ] = useState(false);

  const [
    editingTransaction,
    setEditingTransaction,
  ] = useState(null);

  const [
    filterType,
    setFilterType,
  ] = useState("All");

  const [
    filterCategory,
    setFilterCategory,
  ] = useState("All");

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    form,
    setForm,
  ] = useState(
    createEmptyForm()
  );

  // ===================================================
  // SYNCHRONIZATION
  // ===================================================

  useEffect(() => {

    const refreshTransactions = () => {
      setTransactions(
        getTransactions()
      );
    };

    window.addEventListener(
      "storage",
      refreshTransactions
    );

    window.addEventListener(
      "financeDataUpdated",
      refreshTransactions
    );

    return () => {

      window.removeEventListener(
        "storage",
        refreshTransactions
      );

      window.removeEventListener(
        "financeDataUpdated",
        refreshTransactions
      );

    };

  }, []);

  // ===================================================
  // STATISTICS
  // ===================================================

  const stats = useMemo(() => {

    let income = 0;
    let expenses = 0;

    transactions.forEach(
      (transaction) => {

        const amount =
          safeAmount(
            transaction.amount
          );

        if (
          normalizeType(
            transaction.type
          ) === "Income"
        ) {
          income += amount;
        } else {
          expenses += amount;
        }

      }
    );

    return {
      income,
      expenses,
      balance:
        income - expenses,
      count:
        transactions.length,
    };

  }, [transactions]);

  // ===================================================
  // FILTERED TRANSACTIONS
  // ===================================================

  const filteredTransactions =
    useMemo(() => {

      const query =
        search
          .trim()
          .toLowerCase();

      return [...transactions]
        .filter((transaction) => {

          const type =
            normalizeType(
              transaction.type
            );

          if (
            filterType !== "All" &&
            type !== filterType
          ) {
            return false;
          }

          if (
            filterCategory !==
              "All" &&
            transaction.category !==
              filterCategory
          ) {
            return false;
          }

          if (!query) {
            return true;
          }

          const title =
            transaction.title ||
            transaction.name ||
            "";

          const category =
            transaction.category ||
            "";

          const note =
            transaction.note ||
            "";

          return (
            title
              .toLowerCase()
              .includes(query) ||
            category
              .toLowerCase()
              .includes(query) ||
            note
              .toLowerCase()
              .includes(query)
          );

        })
        .sort((a, b) => {

          const dateA =
            new Date(
              a.date ||
                a.createdAt ||
                0
            ).getTime();

          const dateB =
            new Date(
              b.date ||
                b.createdAt ||
                0
            ).getTime();

          return dateB - dateA;

        });

    }, [
      transactions,
      filterType,
      filterCategory,
      search,
    ]);

  // ===================================================
  // FORM HELPERS
  // ===================================================

  const updateForm = (
    field,
    value
  ) => {

    setForm((current) => ({
      ...current,
      [field]: value,
    }));

  };

  const resetForm = () => {

    setForm(
      createEmptyForm()
    );

    setEditingTransaction(
      null
    );

    setShowForm(false);

  };

  // ===================================================
  // OPEN ADD FORM
  // ===================================================

  const openAddForm = () => {

    setEditingTransaction(
      null
    );

    setForm(
      createEmptyForm()
    );

    setShowForm(true);

  };

  // ===================================================
  // EDIT TRANSACTION
  // ===================================================

  const handleEdit = (
    transaction
  ) => {

    setEditingTransaction(
      transaction
    );

    setForm({
      title:
        transaction.title ||
        transaction.name ||
        "",

      amount:
        transaction.amount ||
        "",

      type:
        normalizeType(
          transaction.type
        ),

      category:
        transaction.category ||
        "Other",

      date:
        transaction.date ||
        getToday(),

      note:
        transaction.note ||
        "",
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  // ===================================================
  // SUBMIT
  // ===================================================

  const handleSubmit = (
    event
  ) => {

    event.preventDefault();

    const title =
      form.title.trim();

    const amount =
      safeAmount(
        form.amount
      );

    if (!title) {
      alert(
        "Please enter a transaction description."
      );

      return;
    }

    if (amount <= 0) {
      alert(
        "Please enter an amount greater than 0."
      );

      return;
    }

    const transactionData = {

      title,

      amount,

      type:
        normalizeType(
          form.type
        ),

      category:
        form.category ||
        "Other",

      date:
        form.date ||
        getToday(),

      note:
        form.note.trim(),

    };

    // ===============================================
    // UPDATE
    // ===============================================

    if (editingTransaction) {

      const updated =
        updateTransaction(
          editingTransaction.id,
          transactionData
        );

      setTransactions(
        updated
      );

    }

    // ===============================================
    // ADD
    // ===============================================

    else {

      const newTransaction =
        addTransaction(
          transactionData
        );

      setTransactions(
        (current) => [
          newTransaction,
          ...current,
        ]
      );

    }

    resetForm();

  };

  // ===================================================
  // DELETE
  // ===================================================

  const handleDelete = (
    transaction
  ) => {

    const title =
      transaction.title ||
      transaction.name ||
      "this transaction";

    const confirmed =
      window.confirm(
        `Delete "${title}"?`
      );

    if (!confirmed) {
      return;
    }

    const updated =
      deleteTransaction(
        transaction.id
      );

    setTransactions(
      updated
    );

  };

  // ===================================================
  // UI
  // ===================================================

  return (

    <div className="page finance-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="page-header">

        <div>

          <p className="eyebrow">
            FINANCE
          </p>

          <h1>
            Transactions
          </h1>

          <p className="dashboard-subtitle">
            Track your income and expenses,
            understand your spending, and
            stay in control of your money.
          </p>

        </div>

        <button
          type="button"
          className="primary-button"
          onClick={openAddForm}
        >
          + Add Transaction
        </button>

      </div>

      {/* =================================================
          STATISTICS
          ================================================= */}

      <div className="finance-stats-grid">

        {/* INCOME */}

        <div className="dashboard-card finance-stat-card">

          <span>
            Total Income
          </span>

          <strong className="money-income">
            {formatMoney(
              stats.income
            )}
          </strong>

        </div>

        {/* EXPENSE */}

        <div className="dashboard-card finance-stat-card">

          <span>
            Total Expenses
          </span>

          <strong className="money-expense">
            {formatMoney(
              stats.expenses
            )}
          </strong>

        </div>

        {/* BALANCE */}

        <div className="dashboard-card finance-stat-card">

          <span>
            Balance
          </span>

          <strong
            className={
              stats.balance < 0
                ? "money-expense"
                : "money-income"
            }
          >
            {formatMoney(
              stats.balance
            )}
          </strong>

        </div>

        {/* COUNT */}

        <div className="dashboard-card finance-stat-card">

          <span>
            Transactions
          </span>

          <strong>
            {stats.count}
          </strong>

        </div>

      </div>

      {/* =================================================
          FORM
          ================================================= */}

      {showForm && (

        <section className="dashboard-card finance-form-card">

          <div className="finance-section-header">

            <div>

              <p className="eyebrow">
                {editingTransaction
                  ? "EDIT TRANSACTION"
                  : "NEW TRANSACTION"}
              </p>

              <h2>
                {editingTransaction
                  ? "Edit Transaction"
                  : "Add Transaction"}
              </h2>

            </div>

            <button
              type="button"
              className="icon-button"
              onClick={resetForm}
              aria-label="Close form"
            >
              ×
            </button>

          </div>

          <form
            className="finance-form"
            onSubmit={
              handleSubmit
            }
          >

            <div className="finance-form-grid">

              {/* DESCRIPTION */}

              <label>

                <span>
                  Description
                </span>

                <input
                  type="text"
                  value={
                    form.title
                  }
                  onChange={(event) =>
                    updateForm(
                      "title",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Monthly salary"
                  required
                />

              </label>

              {/* AMOUNT */}

              <label>

                <span>
                  Amount (ETB)
                </span>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={
                    form.amount
                  }
                  onChange={(event) =>
                    updateForm(
                      "amount",
                      event.target.value
                    )
                  }
                  placeholder="0.00"
                  required
                />

              </label>

              {/* TYPE */}

              <label>

                <span>
                  Type
                </span>

                <select
                  value={
                    form.type
                  }
                  onChange={(event) =>
                    updateForm(
                      "type",
                      event.target.value
                    )
                  }
                >

                  <option value="Expense">
                    Expense
                  </option>

                  <option value="Income">
                    Income
                  </option>

                </select>

              </label>

              {/* CATEGORY */}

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

              {/* DATE */}

              <label>

                <span>
                  Date
                </span>

                <input
                  type="date"
                  value={
                    form.date
                  }
                  onChange={(event) =>
                    updateForm(
                      "date",
                      event.target.value
                    )
                  }
                />

              </label>

            </div>

            {/* NOTE */}

            <label>

              <span>
                Note
              </span>

              <textarea
                rows="4"
                value={
                  form.note
                }
                onChange={(event) =>
                  updateForm(
                    "note",
                    event.target.value
                  )
                }
                placeholder="Optional note..."
              />

            </label>

            {/* ACTIONS */}

            <div className="finance-form-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={
                  resetForm
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                {editingTransaction
                  ? "Save Changes"
                  : "Add Transaction"}
              </button>

            </div>

          </form>

        </section>

      )}

      {/* =================================================
          FILTERS
          ================================================= */}

      <section className="dashboard-card finance-filters-card">

        <div className="finance-filters">

          {/* SEARCH */}

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            placeholder="Search transactions..."
          />

          {/* TYPE */}

          <select
            value={
              filterType
            }
            onChange={(event) =>
              setFilterType(
                event.target.value
              )
            }
          >

            <option value="All">
              All Types
            </option>

            <option value="Income">
              Income
            </option>

            <option value="Expense">
              Expense
            </option>

          </select>

          {/* CATEGORY */}

          <select
            value={
              filterCategory
            }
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
          TRANSACTION HEADER
          ================================================= */}

      <div className="finance-section-header">

        <div>

          <p className="eyebrow">
            ACTIVITY
          </p>

          <h2>
            Recent Transactions
          </h2>

        </div>

        <span>
          {filteredTransactions.length} results
        </span>

      </div>

      {/* =================================================
          EMPTY STATE
          ================================================= */}

      {filteredTransactions.length ===
      0 ? (

        <div className="dashboard-card finance-empty-state">

          <div className="finance-empty-icon">
            🧾
          </div>

          <h3>
            No transactions found
          </h3>

          <p>
            Start recording your income
            and expenses to build your
            financial history.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={
              openAddForm
            }
          >
            + Add Transaction
          </button>

        </div>

      ) : (

        /* =================================================
           TRANSACTION LIST
           ================================================= */

        <div className="dashboard-card finance-transactions-list">

          {filteredTransactions.map(
            (transaction) => {

              const isIncome =
                normalizeType(
                  transaction.type
                ) === "Income";

              const amount =
                safeAmount(
                  transaction.amount
                );

              return (

                <article
                  key={
                    transaction.id
                  }
                  className="finance-transaction-row"
                >

                  {/* ICON */}

                  <div
                    className={`finance-transaction-icon ${
                      isIncome
                        ? "income"
                        : "expense"
                    }`}
                  >
                    {isIncome
                      ? "↗"
                      : "↘"}
                  </div>

                  {/* INFORMATION */}

                  <div className="finance-transaction-main">

                    <h3>
                      {
                        transaction.title ||
                        transaction.name ||
                        "Transaction"
                      }
                    </h3>

                    <div className="finance-transaction-meta">

                      <span>
                        {
                          transaction.category ||
                          "Other"
                        }
                      </span>

                      <span>
                        {
                          transaction.date ||
                          "No date"
                        }
                      </span>

                      {transaction.note && (

                        <span>
                          {
                            transaction.note
                          }
                        </span>

                      )}

                    </div>

                  </div>

                  {/* AMOUNT */}

                  <div
                    className={`finance-transaction-amount ${
                      isIncome
                        ? "income"
                        : "expense"
                    }`}
                  >

                    {isIncome
                      ? "+"
                      : "−"}

                    {formatMoney(
                      amount
                    )}

                  </div>

                  {/* ACTIONS */}

                  <div className="finance-transaction-actions">

                    <button
                      type="button"
                      onClick={() =>
                        handleEdit(
                          transaction
                        )
                      }
                      aria-label="Edit transaction"
                      title="Edit"
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(
                          transaction
                        )
                      }
                      aria-label="Delete transaction"
                      title="Delete"
                    >
                      ×
                    </button>

                  </div>

                </article>

              );

            }
          )}

        </div>

      )}

    </div>

  );
}

export default FinanceTransactions;