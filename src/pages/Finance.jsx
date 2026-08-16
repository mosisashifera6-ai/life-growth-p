import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./Finance.css";

const TRANSACTION_KEY = "lifeGrowth_transactions";
const SAVINGS_KEY = "lifeGrowth_savingsGoals";

function Finance() {
  // =====================================================
  // LOAD TRANSACTIONS
  // =====================================================
const { t } = useLanguage();
  const transactions = useMemo(() => {
    try {
      const saved = localStorage.getItem(
        TRANSACTION_KEY
      );

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error(
        "Failed to load transactions:",
        error
      );

      return [];
    }
  }, []);

  // =====================================================
  // LOAD SAVINGS GOALS
  // =====================================================

  const savingsGoals = useMemo(() => {
    try {
      const saved = localStorage.getItem(
        SAVINGS_KEY
      );

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error(
        "Failed to load savings goals:",
        error
      );

      return [];
    }
  }, []);

  // =====================================================
  // RECENT TRANSACTIONS
  // =====================================================

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => {
        const dateA = new Date(
          a.date || a.createdAt || 0
        );

        const dateB = new Date(
          b.date || b.createdAt || 0
        );

        return dateB - dateA;
      })
      .slice(0, 5);
  }, [transactions]);

  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));
  };

  // =====================================================
  // FINANCIAL ACTIVITY SUMMARY
  // =====================================================

  const financialActivity = useMemo(() => {
    const income = transactions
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

    const expenses = transactions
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

    return {
      income,
      expenses,
      difference: income - expenses,
    };
  }, [transactions]);

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="page finance-page">

      {/* =================================================
          HERO
          ================================================= */}

      <section className="finance-hero">

        <div className="finance-hero-content">

          <div className="finance-kicker">
            <span className="finance-kicker-dot" />
            GROW · FINANCE
          </div>

          <h1>
            Build a better
            <span> financial future.</span>
          </h1>

          <p>
            Understand where your money goes,
            control your spending, and build
            financial habits that support the
            life you want.
          </p>

        </div>

        <div className="finance-hero-symbol">
          $
        </div>

      </section>


      {/* =================================================
          FINANCE TOOLS
          ================================================= */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              MONEY MANAGEMENT
            </p>

            <h2>
              Finance Tools
            </h2>

            <p>
              Choose a tool to manage a specific
              part of your financial life.
            </p>

          </div>

        </div>


        <div className="finance-tools">

          {/* TRANSACTIONS */}

          <Link
            to="/finance/transactions"
            className="finance-tool"
          >

            <span className="finance-tool-icon">
              🧾
            </span>

            <div className="finance-tool-content">

              <div className="finance-tool-title">
                <h3>
                  Transactions
                </h3>

                <span>
                  →
                </span>
              </div>

              <p>
                Record and manage your income
                and expenses.
              </p>

            </div>

          </Link>


          {/* BUDGET */}

          <Link
            to="/finance/budget"
            className="finance-tool"
          >

            <span className="finance-tool-icon">
              📊
            </span>

            <div className="finance-tool-content">

              <div className="finance-tool-title">

                <h3>
                  Budget
                </h3>

                <span>
                  →
                </span>

              </div>

              <p>
                Plan your spending and stay
                within your limits.
              </p>

            </div>

          </Link>


          {/* SAVINGS */}

          <Link
            to="/finance/savings-goals"
            className="finance-tool"
          >

            <span className="finance-tool-icon">
              🎯
            </span>

            <div className="finance-tool-content">

              <div className="finance-tool-title">

                <h3>
                  Savings Goals
                </h3>

                <span>
                  →
                </span>

              </div>

              <p>
                Set financial targets and
                track your progress.
              </p>

            </div>

          </Link>

        </div>

      </section>


      {/* =================================================
          FINANCIAL SNAPSHOT
          ================================================= */}

      <section className="finance-snapshot-grid">

        <div className="dashboard-card finance-snapshot-card">

          <div className="snapshot-icon">
            ↗
          </div>

          <div>

            <span>
              MONEY RECEIVED
            </span>

            <strong>
              {formatMoney(
                financialActivity.income
              )}
            </strong>

            <small>
              Recorded income
            </small>

          </div>

        </div>


        <div className="dashboard-card finance-snapshot-card">

          <div className="snapshot-icon expense">
            ↘
          </div>

          <div>

            <span>
              MONEY SPENT
            </span>

            <strong>
              {formatMoney(
                financialActivity.expenses
              )}
            </strong>

            <small>
              Recorded expenses
            </small>

          </div>

        </div>


        <div className="dashboard-card finance-snapshot-card">

          <div className="snapshot-icon savings">
            🎯
          </div>

          <div>

            <span>
              SAVINGS GOALS
            </span>

            <strong>
              {savingsGoals.length}
            </strong>

            <small>
              Financial goals
            </small>

          </div>

        </div>

      </section>


      {/* =================================================
          RECENT TRANSACTIONS
          ================================================= */}

      <section className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              ACTIVITY
            </p>

            <h2>
              Recent Transactions
            </h2>

            <p>
              Your latest recorded financial
              activity.
            </p>

          </div>

          <Link
            to="/finance/transactions"
            className="finance-view-link"
          >
            View all →
          </Link>

        </div>


        {recentTransactions.length === 0 ? (

          <div className="empty-state">

            <div className="empty-state-icon">
              🧾
            </div>

            <h3>
              No transactions yet
            </h3>

            <p>
              Add your first income or expense
              to start building your financial
              history.
            </p>

            <Link
              to="/finance/transactions"
              className="primary-button"
            >
              + Add Transaction
            </Link>

          </div>

        ) : (

          <div className="recent-transactions">

            {recentTransactions.map(
              (transaction) => {

                const isIncome =
                  transaction.type ===
                  "income";

                return (

                  <div
                    className="recent-transaction"
                    key={transaction.id}
                  >

                    <div
                      className={`transaction-icon ${
                        isIncome
                          ? "income"
                          : "expense"
                      }`}
                    >
                      {isIncome
                        ? "↗"
                        : "↘"}
                    </div>


                    <div className="transaction-info">

                      <h3>
                        {transaction.title ||
                          transaction.name ||
                          "Transaction"}
                      </h3>

                      <p>
                        {transaction.category ||
                          "Other"}
                      </p>

                    </div>


                    <strong
                      className={
                        isIncome
                          ? "money-income"
                          : "money-expense"
                      }
                    >
                      {isIncome ? "+" : "-"}
                      {formatMoney(
                        Math.abs(
                          Number(
                            transaction.amount ||
                              0
                          )
                        )
                      )}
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
              FUTURE
            </p>

            <h2>
              Savings Goals
            </h2>

            <p>
              Turn your financial goals into
              measurable progress.
            </p>

          </div>

          <Link
            to="/finance/savings-goals"
            className="finance-view-link"
          >
            Manage →
          </Link>

        </div>


        {savingsGoals.length === 0 ? (

          <div className="empty-state">

            <div className="empty-state-icon">
              🎯
            </div>

            <h3>
              No savings goals yet
            </h3>

            <p>
              Create a goal and start building
              toward something meaningful.
            </p>

            <Link
              to="/finance/savings-goals"
              className="primary-button"
            >
              + Create Goal
            </Link>

          </div>

        ) : (

          <div className="finance-goals">

            {savingsGoals
              .slice(0, 4)
              .map((goal) => {

                const target =
                  Number(
                    goal.goalAmount || 0
                  );

                const current =
                  Number(
                    goal.currentSavings || 0
                  );

                const progress =
                  target <= 0
                    ? 0
                    : Math.min(
                        Math.round(
                          (current /
                            target) *
                            100
                        ),
                        100
                      );

                return (

                  <div
                    className="finance-goal"
                    key={goal.id}
                  >

                    <div className="finance-goal-header">

                      <div>

                        <span className="finance-goal-label">
                          SAVINGS GOAL
                        </span>

                        <h3>
                          {goal.name ||
                            "Savings Goal"}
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
                        {formatMoney(
                          current
                        )}
                      </span>

                      <span>
                        Target{" "}
                        {formatMoney(
                          target
                        )}
                      </span>

                    </div>

                  </div>

                );
              })}

          </div>

        )}

      </section>


      {/* =================================================
          FINANCIAL SUMMARY
          ================================================= */}

      <section className="dashboard-card finance-summary">

        <div className="finance-summary-icon">
          ✦
        </div>

        <div>

          <p className="eyebrow">
            FINANCIAL SUMMARY
          </p>

          <h2>

            {transactions.length === 0 &&
            savingsGoals.length === 0
              ? "Start building your financial picture."
              : financialActivity.difference > 0
              ? "Your recorded income is currently ahead of your expenses."
              : financialActivity.difference < 0
              ? "Your recorded expenses are currently higher than your income."
              : "Your recorded income and expenses are currently balanced."}

          </h2>

          <p>
            Keep recording your financial
            activity and reviewing your goals
            regularly. Consistent awareness
            leads to better financial decisions.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Finance;