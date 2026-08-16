import { useMemo, useState } from "react";

import {
  addTransaction,
  getTransactions,
  saveTransactions,
} from "../utils/financeStorage";

import "./Transactions.css";

// =====================================================
// CATEGORIES
// =====================================================

const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Business",
  "Gift",
  "Other",
];

const EXPENSE_CATEGORIES = [
  "Food",
  "Transport",
  "Education",
  "Health",
  "Bills",
  "Shopping",
  "Entertainment",
  "Rent",
  "Other",
];

// =====================================================
// TRANSACTIONS PAGE
// =====================================================

function Transactions() {
  // ===================================================
  // TRANSACTIONS
  // ===================================================

  const [transactions, setTransactions] =
    useState(() => getTransactions());

  // ===================================================
  // FORM
  // ===================================================

  const [type, setType] = useState("expense");

  const [amount, setAmount] = useState("");

  const [category, setCategory] =
    useState("Food");

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [note, setNote] = useState("");

  // ===================================================
  // FILTER
  // ===================================================

  const [filterType, setFilterType] =
    useState("all");

  const [categoryFilter, setCategoryFilter] =
    useState("all");

  const [search, setSearch] = useState("");

  // ===================================================
  // EDIT
  // ===================================================

  const [editingId, setEditingId] =
    useState(null);

  // ===================================================
  // CURRENT CATEGORIES
  // ===================================================

  const categories =
    type === "income"
      ? INCOME_CATEGORIES
      : EXPENSE_CATEGORIES;

  // ===================================================
  // CHANGE TYPE
  // ===================================================

  const handleTypeChange = (newType) => {
    setType(newType);

    if (newType === "income") {
      setCategory("Salary");
    } else {
      setCategory("Food");
    }
  };

  // ===================================================
  // RESET FORM
  // ===================================================

  const resetForm = () => {
    setType("expense");
    setAmount("");
    setCategory("Food");
    setDate(
      new Date().toISOString().split("T")[0]
    );
    setNote("");
    setEditingId(null);
  };

  // ===================================================
  // SUBMIT
  // ===================================================

  const handleSubmit = () => {
    const cleanAmount = Number(amount);

    if (!cleanAmount || cleanAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    if (!date) {
      alert("Please select a date.");
      return;
    }

    // =================================================
    // UPDATE
    // =================================================

    if (editingId !== null) {
      const updatedTransactions =
        transactions.map((transaction) =>
          transaction.id === editingId
            ? {
                ...transaction,
                type,
                amount: cleanAmount,
                category,
                date,
                note: note.trim(),
                updatedAt:
                  new Date().toISOString(),
              }
            : transaction
        );

      saveTransactions(
        updatedTransactions
      );

      setTransactions(
        updatedTransactions
      );

      resetForm();

      return;
    }

    // =================================================
    // ADD
    // =================================================

    const newTransaction =
      addTransaction({
        type,
        amount: cleanAmount,
        category,
        date,
        note: note.trim(),
      });

    setTransactions((current) => [
      newTransaction,
      ...current,
    ]);

    resetForm();
  };

  // ===================================================
  // EDIT
  // ===================================================

  const handleEdit = (transaction) => {
    setEditingId(transaction.id);

    setType(transaction.type);

    setAmount(
      String(transaction.amount)
    );

    setCategory(transaction.category);

    setDate(transaction.date);

    setNote(transaction.note || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ===================================================
  // DELETE
  // ===================================================

  const handleDelete = (transactionId) => {
    const confirmed = window.confirm(
      "Delete this transaction?"
    );

    if (!confirmed) {
      return;
    }

    const updatedTransactions =
      transactions.filter(
        (transaction) =>
          transaction.id !==
          transactionId
      );

    saveTransactions(
      updatedTransactions
    );

    setTransactions(
      updatedTransactions
    );

    if (editingId === transactionId) {
      resetForm();
    }
  };

  // ===================================================
  // FILTERED TRANSACTIONS
  // ===================================================

  const filteredTransactions =
    useMemo(() => {
      const cleanSearch =
        search.trim().toLowerCase();

      return transactions.filter(
        (transaction) => {
          // Type filter
          if (
            filterType !== "all" &&
            transaction.type !== filterType
          ) {
            return false;
          }

          // Category filter
          if (
            categoryFilter !== "all" &&
            transaction.category !==
              categoryFilter
          ) {
            return false;
          }

          // Search
          if (cleanSearch) {
            const matchesSearch =
              transaction.category
                ?.toLowerCase()
                .includes(cleanSearch) ||
              transaction.note
                ?.toLowerCase()
                .includes(cleanSearch) ||
              transaction.type
                ?.toLowerCase()
                .includes(cleanSearch);

            if (!matchesSearch) {
              return false;
            }
          }

          return true;
        }
      );
    }, [
      transactions,
      filterType,
      categoryFilter,
      search,
    ]);

  // ===================================================
  // STATISTICS
  // ===================================================

  const totalIncome = transactions
    .filter(
      (transaction) =>
        transaction.type === "income"
    )
    .reduce(
      (total, transaction) =>
        total +
        Number(transaction.amount || 0),
      0
    );

  const totalExpense = transactions
    .filter(
      (transaction) =>
        transaction.type === "expense"
    )
    .reduce(
      (total, transaction) =>
        total +
        Number(transaction.amount || 0),
      0
    );

  const balance =
    totalIncome - totalExpense;

  // ===================================================
  // FORMAT MONEY
  // ===================================================

  const formatMoney = (value) => {
    return new Intl.NumberFormat(
      "en-US",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    ).format(value);
  };

  // ===================================================
  // FORMAT DATE
  // ===================================================

  const formatDate = (value) => {
    if (!value) {
      return "";
    }

    return new Date(
      `${value}T00:00:00`
    ).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // ===================================================
  // UI
  // ===================================================

  return (
    <div className="page transactions-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="page-header">

        <p className="eyebrow">
          FINANCE
        </p>

        <h1>
          Transactions
        </h1>

        <p className="dashboard-subtitle">
          Track where your money comes from
          and where it goes.
        </p>

      </div>


      {/* =================================================
          STATISTICS
          ================================================= */}

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <span>
            Balance
          </span>

          <h2>
            {formatMoney(balance)}
          </h2>

          <p>
            Income − Expenses
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Total Income
          </span>

          <h2 className="income-text">
            +{formatMoney(totalIncome)}
          </h2>

          <p>
            Money received
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Total Expenses
          </span>

          <h2 className="expense-text">
            -{formatMoney(totalExpense)}
          </h2>

          <p>
            Money spent
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Transactions
          </span>

          <h2>
            {transactions.length}
          </h2>

          <p>
            {filteredTransactions.length}{" "}
            currently shown
          </p>

        </div>

      </div>


      {/* =================================================
          ADD / EDIT FORM
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {editingId !== null
                ? "EDIT TRANSACTION"
                : "NEW TRANSACTION"}
            </p>

            <h2>
              {editingId !== null
                ? "Edit transaction"
                : "Add transaction"}
            </h2>

          </div>

        </div>


        <div className="transaction-form">

          {/* TYPE */}

          <div className="transaction-type">

            <button
              type="button"
              className={
                type === "income"
                  ? "type-button income active"
                  : "type-button income"
              }
              onClick={() =>
                handleTypeChange(
                  "income"
                )
              }
            >
              + Income
            </button>

            <button
              type="button"
              className={
                type === "expense"
                  ? "type-button expense active"
                  : "type-button expense"
              }
              onClick={() =>
                handleTypeChange(
                  "expense"
                )
              }
            >
              − Expense
            </button>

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


          {/* CATEGORY */}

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

              {categories.map(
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


          {/* DATE */}

          <div className="form-group">

            <label>
              Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(event) =>
                setDate(
                  event.target.value
                )
              }
            />

          </div>


          {/* NOTE */}

          <div className="form-group">

            <label>
              Note
            </label>

            <input
              type="text"
              value={note}
              onChange={(event) =>
                setNote(
                  event.target.value
                )
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSubmit();
                }
              }}
              placeholder="Example: Monthly salary"
            />

          </div>


          {/* ACTIONS */}

          <div className="transaction-form-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleSubmit}
            >
              {editingId !== null
                ? "✓ Update Transaction"
                : "+ Add Transaction"}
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
          TRANSACTION LIST
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              MONEY ACTIVITY
            </p>

            <h2>
              Your Transactions
            </h2>

          </div>

          <span>
            {filteredTransactions.length}
          </span>

        </div>


        {/* SEARCH */}

        <div className="transaction-search">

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

        </div>


        {/* FILTERS */}

        <div className="transaction-filters">

          <button
            type="button"
            className={
              filterType === "all"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilterType("all")
            }
          >
            All
          </button>

          <button
            type="button"
            className={
              filterType === "income"
                ? "active income-filter"
                : ""
            }
            onClick={() =>
              setFilterType("income")
            }
          >
            Income
          </button>

          <button
            type="button"
            className={
              filterType === "expense"
                ? "active expense-filter"
                : ""
            }
            onClick={() =>
              setFilterType("expense")
            }
          >
            Expenses
          </button>

          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(
                event.target.value
              )
            }
          >

            <option value="all">
              All Categories
            </option>

            {[
              ...new Set([
                ...INCOME_CATEGORIES,
                ...EXPENSE_CATEGORIES,
              ]),
            ].map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}

          </select>

        </div>


        {/* EMPTY */}

        {filteredTransactions.length === 0 ? (

          <div className="empty-state">

            <h3>
              {transactions.length === 0
                ? "No transactions yet"
                : "No transactions found"}
            </h3>

            <p>
              {transactions.length === 0
                ? "Add your first income or expense above."
                : "Try another search or filter."}
            </p>

          </div>

        ) : (

          <div className="transaction-list">

            {filteredTransactions.map(
              (transaction) => {

                const isIncome =
                  transaction.type ===
                  "income";

                return (

                  <article
                    className={`transaction-item ${
                      isIncome
                        ? "income"
                        : "expense"
                    }`}
                    key={transaction.id}
                  >

                    {/* LEFT */}

                    <div className="transaction-info">

                      <div className="transaction-icon">

                        {isIncome
                          ? "+"
                          : "−"}

                      </div>


                      <div>

                        <h3>
                          {transaction.category}
                        </h3>

                        <div className="transaction-meta">

                          <span>
                            {formatDate(
                              transaction.date
                            )}
                          </span>

                          {transaction.note && (
                            <span>
                              {transaction.note}
                            </span>
                          )}

                        </div>

                      </div>

                    </div>


                    {/* RIGHT */}

                    <div className="transaction-right">

                      <strong>
                        {isIncome
                          ? "+"
                          : "-"}
                        {formatMoney(
                          transaction.amount
                        )}
                      </strong>


                      <div className="transaction-actions">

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
                          aria-label="Delete transaction"
                        >
                          ×
                        </button>

                      </div>

                    </div>

                  </article>

                );
              }
            )}

          </div>

        )}

      </div>


      {/* =================================================
          SUMMARY
          ================================================= */}

      <div className="dashboard-card">

        <p className="eyebrow">
          FINANCE SUMMARY
        </p>

        <h2>
          {transactions.length === 0
            ? "Start tracking your money."
            : balance > 0
            ? "Your income is currently higher than your expenses."
            : balance < 0
            ? "Your expenses are currently higher than your income."
            : "Your income and expenses are balanced."}
        </h2>

        <p>
          {transactions.length}{" "}
          {transactions.length === 1
            ? "transaction"
            : "transactions"}{" "}
          saved locally on this device.
        </p>

      </div>

    </div>
  );
}

export default Transactions;