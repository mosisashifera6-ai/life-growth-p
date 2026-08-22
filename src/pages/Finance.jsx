import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import "./Finance.css";

import { getTransactions } from "../utils/financeStorage";
import { useLanguage } from "../context/LanguageContext";

// =====================================================
// STORAGE
// =====================================================

const SAVINGS_KEY = "lifeGrowth_savingsGoals";

// =====================================================
// TRANSLATION HELPER
// =====================================================

function getTranslation(t, key, fallback) {
  try {
    const result = t(key);

    if (!result || result === key) {
      return fallback;
    }

    return result;
  } catch {
    return fallback;
  }
}

// =====================================================
// STORAGE HELPER
// =====================================================

function readStorage(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) {
      return fallback;
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    console.error(`Failed to load ${key}:`, error);
    return fallback;
  }
}

// =====================================================
// MONEY
// =====================================================

function formatMoney(amount) {
  const value = Number(amount);

  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

// =====================================================
// TRANSACTION HELPERS
// =====================================================

function getAmount(transaction) {
  const amount = Number(transaction?.amount);

  return Number.isFinite(amount) ? Math.abs(amount) : 0;
}

function getType(transaction) {
  return transaction?.type === "Income" ? "Income" : "Expense";
}

function getTransactionDate(transaction) {
  const value =
    transaction?.date ||
    transaction?.createdAt ||
    transaction?.updatedAt;

  if (!value) {
    return 0;
  }

  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp) ? 0 : timestamp;
}

// =====================================================
// SAVINGS HELPERS
// =====================================================

function getSavingsTarget(goal) {
  const target = Number(
    goal?.goalAmount ??
      goal?.targetAmount ??
      goal?.target ??
      0
  );

  return Number.isFinite(target) && target > 0
    ? target
    : 0;
}

function getCurrentSavings(goal) {
  const current = Number(
    goal?.currentSavings ??
      goal?.savedAmount ??
      goal?.currentAmount ??
      0
  );

  return Number.isFinite(current) && current > 0
    ? current
    : 0;
}

// =====================================================
// COMPONENT
// =====================================================

function Finance() {
  const { t } = useLanguage();

  // ===================================================
  // TRANSLATION SHORTCUT
  // ===================================================

  const tr = (key, fallback) =>
    getTranslation(t, key, fallback);

  // ===================================================
  // STATE
  // ===================================================

  const [transactions, setTransactions] = useState(() =>
    getTransactions()
  );

  const [savingsGoals, setSavingsGoals] = useState(() =>
    readStorage(SAVINGS_KEY)
  );

  // ===================================================
  // REFRESH DATA
  // ===================================================

  useEffect(() => {
    const refreshFinance = () => {
      setTransactions(getTransactions());
      setSavingsGoals(readStorage(SAVINGS_KEY));
    };

    window.addEventListener("storage", refreshFinance);

    window.addEventListener(
      "financeDataUpdated",
      refreshFinance
    );

    return () => {
      window.removeEventListener(
        "storage",
        refreshFinance
      );

      window.removeEventListener(
        "financeDataUpdated",
        refreshFinance
      );
    };
  }, []);

  // ===================================================
  // FINANCIAL ACTIVITY
  // ===================================================

  const financialActivity = useMemo(() => {
    let income = 0;
    let expenses = 0;

    transactions.forEach((transaction) => {
      const amount = getAmount(transaction);

      if (getType(transaction) === "Income") {
        income += amount;
      } else {
        expenses += amount;
      }
    });

    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  // ===================================================
  // SAVINGS SUMMARY
  // ===================================================

  const savingsSummary = useMemo(() => {
    let totalTarget = 0;
    let totalSaved = 0;

    savingsGoals.forEach((goal) => {
      totalTarget += getSavingsTarget(goal);
      totalSaved += getCurrentSavings(goal);
    });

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

    return {
      totalTarget,
      totalSaved,
      remaining,
      progress,
    };
  }, [savingsGoals]);

  // ===================================================
  // RECENT TRANSACTIONS
  // ===================================================

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort(
        (a, b) =>
          getTransactionDate(b) -
          getTransactionDate(a)
      )
      .slice(0, 5);
  }, [transactions]);

  // ===================================================
  // RECENT SAVINGS GOALS
  // ===================================================

  const recentSavingsGoals = useMemo(() => {
    return [...savingsGoals].slice(0, 4);
  }, [savingsGoals]);

  // ===================================================
  // SPENDING BY CATEGORY
  // ===================================================

  const spendingByCategory = useMemo(() => {
    const categoryMap = {};

    transactions.forEach((transaction) => {
      if (getType(transaction) !== "Expense") {
        return;
      }

      const category =
        transaction?.category ||
        tr(
          "finance.categories.other",
          "Other"
        );

      const amount = getAmount(transaction);

      categoryMap[category] =
        (categoryMap[category] || 0) + amount;
    });

    return Object.entries(categoryMap)
      .map(([category, amount]) => ({
        category,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [transactions, t]);

  // ===================================================
  // FINANCIAL STATUS
  // ===================================================

  const financialStatus = useMemo(() => {
    const {
      income,
      expenses,
      balance,
    } = financialActivity;

    if (income === 0 && expenses === 0) {
      return {
        type: "empty",
        title: tr(
          "finance.summary.empty.title",
          "Start building your financial picture."
        ),
        description: tr(
          "finance.summary.empty.description",
          "Record your income and expenses to understand your current financial position."
        ),
      };
    }

    if (balance > 0) {
      return {
        type: "positive",
        title: tr(
          "finance.summary.positive.title",
          "Your recorded income is ahead of your expenses."
        ),
        description: tr(
          "finance.summary.positive.description",
          "Keep tracking your spending and use part of your surplus to build meaningful financial goals."
        ),
      };
    }

    if (balance < 0) {
      return {
        type: "negative",
        title: tr(
          "finance.summary.negative.title",
          "Your recorded expenses are higher than your income."
        ),
        description: tr(
          "finance.summary.negative.description",
          "Review your spending and identify unnecessary expenses you can reduce."
        ),
      };
    }

    return {
      type: "balanced",
      title: tr(
        "finance.summary.balanced.title",
        "Your recorded income and expenses are balanced."
      ),
      description: tr(
        "finance.summary.balanced.description",
        "Continue tracking consistently so you can make better financial decisions."
      ),
    };
  }, [financialActivity, t]);

  // ===================================================
  // UI
  // ===================================================

  return (
    <div className="page finance-page">

      {/* =================================================
          HERO
          ================================================= */}

      <section className="finance-hero">
        <div className="finance-hero-content">

          <div className="finance-kicker">
            <span className="finance-kicker-dot" />

            {tr(
              "finance.hero.kicker",
              "GROW · FINANCE"
            )}
          </div>

          <h1>
            {tr(
              "finance.hero.title",
              "Build a better"
            )}

            <span>
              {" "}
              {tr(
                "finance.hero.titleHighlight",
                "financial future."
              )}
            </span>
          </h1>

          <p>
            {tr(
              "finance.hero.description",
              "Understand where your money goes, control your spending, and build financial habits that support the life you want."
            )}
          </p>

        </div>

        <div
          className="finance-hero-symbol"
          aria-hidden="true"
        >
          ETB
        </div>
      </section>

      {/* =================================================
          FINANCE TOOLS
          ================================================= */}

      <section className="dashboard-card large-card">

        <div className="section-header">
          <div>

            <p className="eyebrow">
              {tr(
                "finance.tools.kicker",
                "MONEY MANAGEMENT"
              )}
            </p>

            <h2>
              {tr(
                "finance.tools.title",
                "Finance Tools"
              )}
            </h2>

            <p>
              {tr(
                "finance.tools.description",
                "Manage different parts of your financial life."
              )}
            </p>

          </div>
        </div>

        <div className="finance-tools">

          {/* TRANSACTIONS */}

          <Link
            to="/finance/transactions"
            className="finance-tool"
          >
            <span
              className="finance-tool-icon"
              aria-hidden="true"
            >
              🧾
            </span>

            <div className="finance-tool-content">

              <div className="finance-tool-title">
                <h3>
                  {tr(
                    "finance.tools.transactions.title",
                    "Transactions"
                  )}
                </h3>

                <span aria-hidden="true">
                  →
                </span>
              </div>

              <p>
                {tr(
                  "finance.tools.transactions.description",
                  "Record and manage your income and expenses."
                )}
              </p>

            </div>
          </Link>

          {/* BUDGET */}

          <Link
            to="/finance/budget"
            className="finance-tool"
          >
            <span
              className="finance-tool-icon"
              aria-hidden="true"
            >
              📊
            </span>

            <div className="finance-tool-content">

              <div className="finance-tool-title">
                <h3>
                  {tr(
                    "finance.tools.budget.title",
                    "Budget"
                  )}
                </h3>

                <span aria-hidden="true">
                  →
                </span>
              </div>

              <p>
                {tr(
                  "finance.tools.budget.description",
                  "Plan your spending and control your limits."
                )}
              </p>

            </div>
          </Link>

          {/* SAVINGS */}

          <Link
            to="/finance/savings-goals"
            className="finance-tool"
          >
            <span
              className="finance-tool-icon"
              aria-hidden="true"
            >
              🎯
            </span>

            <div className="finance-tool-content">

              <div className="finance-tool-title">
                <h3>
                  {tr(
                    "finance.tools.savings.title",
                    "Savings Goals"
                  )}
                </h3>

                <span aria-hidden="true">
                  →
                </span>
              </div>

              <p>
                {tr(
                  "finance.tools.savings.description",
                  "Set targets and track your savings progress."
                )}
              </p>

            </div>
          </Link>

        </div>
      </section>

      {/* =================================================
          FINANCIAL SNAPSHOT
          ================================================= */}

      <section className="finance-snapshot-grid">

        {/* INCOME */}

        <div className="dashboard-card finance-snapshot-card">

          <div className="snapshot-icon">
            ↗
          </div>

          <div>

            <span>
              {tr(
                "finance.snapshot.income.label",
                "MONEY RECEIVED"
              )}
            </span>

            <strong>
              {formatMoney(
                financialActivity.income
              )}
            </strong>

            <small>
              {tr(
                "finance.snapshot.income.description",
                "Total recorded income"
              )}
            </small>

          </div>
        </div>

        {/* EXPENSES */}

        <div className="dashboard-card finance-snapshot-card">

          <div className="snapshot-icon expense">
            ↘
          </div>

          <div>

            <span>
              {tr(
                "finance.snapshot.expenses.label",
                "MONEY SPENT"
              )}
            </span>

            <strong>
              {formatMoney(
                financialActivity.expenses
              )}
            </strong>

            <small>
              {tr(
                "finance.snapshot.expenses.description",
                "Total recorded expenses"
              )}
            </small>

          </div>
        </div>

        {/* BALANCE */}

        <div className="dashboard-card finance-snapshot-card">

          <div
            className={`snapshot-icon ${
              financialActivity.balance < 0
                ? "expense"
                : "balance"
            }`}
          >
            ETB
          </div>

          <div>

            <span>
              {tr(
                "finance.snapshot.balance.label",
                "CURRENT BALANCE"
              )}
            </span>

            <strong>
              {formatMoney(
                financialActivity.balance
              )}
            </strong>

            <small>
              {tr(
                "finance.snapshot.balance.description",
                "Income minus expenses"
              )}
            </small>

          </div>
        </div>

        {/* SAVINGS */}

        <div className="dashboard-card finance-snapshot-card">

          <div className="snapshot-icon savings">
            🎯
          </div>

          <div>

            <span>
              {tr(
                "finance.snapshot.savings.label",
                "SAVINGS GOALS"
              )}
            </span>

            <strong>
              {savingsGoals.length}
            </strong>

            <small>
              {formatMoney(
                savingsSummary.totalSaved
              )}{" "}
              {tr(
                "finance.snapshot.savings.saved",
                "saved"
              )}
            </small>

          </div>
        </div>

      </section>

      {/* =================================================
          SPENDING BREAKDOWN
          ================================================= */}

      {spendingByCategory.length > 0 && (
        <section className="dashboard-card large-card">

          <div className="section-header">

            <div>

              <p className="eyebrow">
                {tr(
                  "finance.spending.kicker",
                  "SPENDING"
                )}
              </p>

              <h2>
                {tr(
                  "finance.spending.title",
                  "Spending by Category"
                )}
              </h2>

              <p>
                {tr(
                  "finance.spending.description",
                  "See where your recorded expenses are going."
                )}
              </p>

            </div>

          </div>

          <div className="finance-category-list">

            {spendingByCategory.map((item) => {

              const percentage =
                financialActivity.expenses > 0
                  ? Math.round(
                      (item.amount /
                        financialActivity.expenses) *
                        100
                    )
                  : 0;

              return (
                <div
                  className="finance-category-item"
                  key={item.category}
                >

                  <div className="finance-category-header">

                    <span>
                      {item.category}
                    </span>

                    <strong>
                      {formatMoney(item.amount)}
                    </strong>

                  </div>

                  <div className="progress-bar">

                    <div
                      style={{
                        width: `${percentage}%`,
                      }}
                    />

                  </div>

                  <small>
                    {percentage}%{" "}
                    {tr(
                      "finance.spending.ofExpenses",
                      "of total expenses"
                    )}
                  </small>

                </div>
              );
            })}

          </div>

        </section>
      )}

      {/* =================================================
          SAVINGS OVERVIEW
          ================================================= */}

      {savingsGoals.length > 0 && (
        <section className="dashboard-card large-card">

          <div className="section-header">

            <div>

              <p className="eyebrow">
                {tr(
                  "finance.savingsOverview.kicker",
                  "SAVINGS"
                )}
              </p>

              <h2>
                {tr(
                  "finance.savingsOverview.title",
                  "Savings Overview"
                )}
              </h2>

              <p>
                {tr(
                  "finance.savingsOverview.description",
                  "Your overall progress toward your savings targets."
                )}
              </p>

            </div>

            <Link
              to="/finance/savings-goals"
              className="finance-view-link"
            >
              {tr(
                "finance.actions.manage",
                "Manage →"
              )}
            </Link>

          </div>

          <div className="finance-savings-overview">

            <div className="finance-savings-stat">
              <span>
                {tr(
                  "finance.savingsOverview.totalSaved",
                  "TOTAL SAVED"
                )}
              </span>

              <strong>
                {formatMoney(
                  savingsSummary.totalSaved
                )}
              </strong>
            </div>

            <div className="finance-savings-stat">
              <span>
                {tr(
                  "finance.savingsOverview.totalTarget",
                  "TOTAL TARGET"
                )}
              </span>

              <strong>
                {formatMoney(
                  savingsSummary.totalTarget
                )}
              </strong>
            </div>

            <div className="finance-savings-stat">
              <span>
                {tr(
                  "finance.savingsOverview.remaining",
                  "REMAINING"
                )}
              </span>

              <strong>
                {formatMoney(
                  savingsSummary.remaining
                )}
              </strong>
            </div>

            <div className="finance-savings-stat">
              <span>
                {tr(
                  "finance.savingsOverview.progress",
                  "OVERALL PROGRESS"
                )}
              </span>

              <strong>
                {savingsSummary.progress}%
              </strong>
            </div>

          </div>

          <div className="progress-bar finance-overall-progress">

            <div
              style={{
                width:
                  `${savingsSummary.progress}%`,
              }}
            />

          </div>

        </section>
      )}

      {/* =================================================
          RECENT TRANSACTIONS
          ================================================= */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {tr(
                "finance.activity.kicker",
                "ACTIVITY"
              )}
            </p>

            <h2>
              {tr(
                "finance.activity.title",
                "Recent Transactions"
              )}
            </h2>

            <p>
              {tr(
                "finance.activity.description",
                "Your latest recorded financial activity."
              )}
            </p>

          </div>

          <Link
            to="/finance/transactions"
            className="finance-view-link"
          >
            {tr(
              "finance.actions.viewAll",
              "View all →"
            )}
          </Link>

        </div>

        {recentTransactions.length === 0 ? (

          <div className="empty-state">

            <div className="empty-state-icon">
              🧾
            </div>

            <h3>
              {tr(
                "finance.transactions.empty.title",
                "No transactions yet"
              )}
            </h3>

            <p>
              {tr(
                "finance.transactions.empty.description",
                "Add your first income or expense to start building your financial history."
              )}
            </p>

            <Link
              to="/finance/transactions"
              className="primary-button"
            >
              {tr(
                "finance.transactions.empty.button",
                "+ Add Transaction"
              )}
            </Link>

          </div>

        ) : (

          <div className="recent-transactions">

            {recentTransactions.map(
              (transaction, index) => {

                const isIncome =
                  getType(transaction) ===
                  "Income";

                const amount =
                  getAmount(transaction);

                return (
                  <div
                    className="recent-transaction"
                    key={
                      transaction.id ||
                      `${getTransactionDate(
                        transaction
                      )}-${index}`
                    }
                  >

                    <div
                      className={`transaction-icon ${
                        isIncome
                          ? "income"
                          : "expense"
                      }`}
                    >
                      {isIncome ? "↗" : "↘"}
                    </div>

                    <div className="transaction-info">

                      <h3>
                        {transaction.title ||
                          transaction.name ||
                          tr(
                            "finance.transaction",
                            "Transaction"
                          )}
                      </h3>

                      <p>
                        {transaction.category ||
                          tr(
                            "finance.categories.other",
                            "Other"
                          )}
                      </p>

                    </div>

                    <strong
                      className={
                        isIncome
                          ? "money-income"
                          : "money-expense"
                      }
                    >
                      {isIncome ? "+" : "−"}
                      {formatMoney(amount)}
                    </strong>

                  </div>
                );
              }
            )}

          </div>
        )}

      </section>

      {/* =================================================
          SAVINGS GOALS
          ================================================= */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {tr(
                "finance.goals.kicker",
                "FUTURE"
              )}
            </p>

            <h2>
              {tr(
                "finance.goals.title",
                "Savings Goals"
              )}
            </h2>

            <p>
              {tr(
                "finance.goals.description",
                "Turn your financial goals into measurable progress."
              )}
            </p>

          </div>

          <Link
            to="/finance/savings-goals"
            className="finance-view-link"
          >
            {tr(
              "finance.actions.manage",
              "Manage →"
            )}
          </Link>

        </div>

        {recentSavingsGoals.length === 0 ? (

          <div className="empty-state">

            <div className="empty-state-icon">
              🎯
            </div>

            <h3>
              {tr(
                "finance.goals.empty.title",
                "No savings goals yet"
              )}
            </h3>

            <p>
              {tr(
                "finance.goals.empty.description",
                "Create a goal and start building toward something meaningful."
              )}
            </p>

            <Link
              to="/finance/savings-goals"
              className="primary-button"
            >
              {tr(
                "finance.goals.empty.button",
                "+ Create Goal"
              )}
            </Link>

          </div>

        ) : (

          <div className="finance-goals">

            {recentSavingsGoals.map(
              (goal, index) => {

                const target =
                  getSavingsTarget(goal);

                const current =
                  getCurrentSavings(goal);

                const progress =
                  target <= 0
                    ? 0
                    : Math.min(
                        Math.round(
                          (current / target) *
                            100
                        ),
                        100
                      );

                return (
                  <div
                    className="finance-goal"
                    key={
                      goal?.id ||
                      `${goal?.name || "goal"}-${index}`
                    }
                  >

                    <div className="finance-goal-header">

                      <div>

                        <span className="finance-goal-label">
                          {tr(
                            "finance.goals.goalLabel",
                            "SAVINGS GOAL"
                          )}
                        </span>

                        <h3>
                          {goal?.name ||
                            goal?.title ||
                            tr(
                              "finance.goals.goal",
                              "Savings Goal"
                            )}
                        </h3>

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>

                    <div className="progress-bar">

                      <div
                        style={{
                          width:
                            `${progress}%`,
                        }}
                      />

                    </div>

                    <div className="finance-goal-meta">

                      <span>
                        {formatMoney(current)}
                      </span>

                      <span>
                        {tr(
                          "finance.goals.target",
                          "Target"
                        )}{" "}
                        {formatMoney(target)}
                      </span>

                    </div>

                  </div>
                );
              }
            )}

          </div>
        )}

      </section>

      {/* =================================================
          FINANCIAL SUMMARY
          ================================================= */}

      <section
        className={`dashboard-card finance-summary ${financialStatus.type}`}
      >

        <div
          className="finance-summary-icon"
          aria-hidden="true"
        >
          ✦
        </div>

        <div>

          <p className="eyebrow">
            {tr(
              "finance.summary.kicker",
              "FINANCIAL SUMMARY"
            )}
          </p>

          <h2>
            {financialStatus.title}
          </h2>

          <p>
            {financialStatus.description}
          </p>

        </div>

      </section>

    </div>
  );
}

export default Finance;