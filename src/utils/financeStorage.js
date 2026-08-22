// ============================================================
// LIFE GROWTH PLANNER
// FINANCE STORAGE
// Single source of truth for:
// Transactions + Budgets + Savings Goals
// Currency: Ethiopian Birr (ETB)
// ============================================================

const TRANSACTIONS_KEY =
  "lifeGrowth_finance_transactions";

const BUDGETS_KEY =
  "lifeGrowth_finance_budgets";

const SAVINGS_GOALS_KEY =
  "lifeGrowth_finance_savings_goals";

// ============================================================
// ID
// ============================================================

export function createFinanceId(prefix = "finance") {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}_${crypto.randomUUID()}`;
  }

  return `${prefix}_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

// ============================================================
// SAFE NUMBER
// ============================================================

export function toAmount(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return 0;
  }

  return Math.max(0, amount);
}

// ============================================================
// READ
// ============================================================

function readArray(key) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed
      : [];
  } catch (error) {
    console.error(
      `Finance storage read error: ${key}`,
      error
    );

    return [];
  }
}

// ============================================================
// WRITE
// ============================================================

function writeArray(key, value) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(
        Array.isArray(value)
          ? value
          : []
      )
    );

    window.dispatchEvent(
      new CustomEvent(
        "financeDataUpdated",
        {
          detail: {
            key,
          },
        }
      )
    );

    return true;
  } catch (error) {
    console.error(
      `Finance storage write error: ${key}`,
      error
    );

    return false;
  }
}

// ============================================================
// TRANSACTIONS
// ============================================================

export function getTransactions() {
  return readArray(
    TRANSACTIONS_KEY
  );
}

export function saveTransactions(
  transactions
) {
  return writeArray(
    TRANSACTIONS_KEY,
    transactions
  );
}

export function addTransaction(
  transaction = {}
) {
  const transactions =
    getTransactions();

  const now =
    new Date().toISOString();

  const type =
    String(
      transaction.type || "Expense"
    ).toLowerCase() === "income"
      ? "Income"
      : "Expense";

  const newTransaction = {
    id:
      transaction.id ||
      createFinanceId(
        "transaction"
      ),

    title:
      transaction.title ||
      "Transaction",

    amount: toAmount(
      transaction.amount
    ),

    type,

    category:
      transaction.category ||
      "Other",

    date:
      transaction.date ||
      new Date()
        .toISOString()
        .slice(0, 10),

    note:
      transaction.note ||
      "",

    createdAt:
      transaction.createdAt ||
      now,

    updatedAt: now,
  };

  const updated = [
    newTransaction,
    ...transactions,
  ];

  saveTransactions(updated);

  return newTransaction;
}

export function updateTransaction(
  id,
  updates = {}
) {
  const transactions =
    getTransactions();

  const updated =
    transactions.map(
      (transaction) => {
        if (
          String(transaction.id) !==
          String(id)
        ) {
          return transaction;
        }

        return {
          ...transaction,

          ...updates,

          id: transaction.id,

          amount:
            updates.amount !==
            undefined
              ? toAmount(
                  updates.amount
                )
              : transaction.amount,

          type:
            updates.type !==
            undefined
              ? String(
                  updates.type
                ).toLowerCase() ===
                "income"
                ? "Income"
                : "Expense"
              : transaction.type,

          updatedAt:
            new Date().toISOString(),
        };
      }
    );

  saveTransactions(updated);

  return updated;
}

export function deleteTransaction(
  id
) {
  const transactions =
    getTransactions();

  const updated =
    transactions.filter(
      (transaction) =>
        String(transaction.id) !==
        String(id)
    );

  saveTransactions(updated);

  return updated;
}

// ============================================================
// BUDGETS
// ============================================================

export function getBudgets() {
  return readArray(
    BUDGETS_KEY
  );
}

export function saveBudgets(
  budgets
) {
  return writeArray(
    BUDGETS_KEY,
    budgets
  );
}

export function addBudget(
  budget = {}
) {
  const budgets =
    getBudgets();

  const now =
    new Date().toISOString();

  const newBudget = {
    id:
      budget.id ||
      createFinanceId(
        "budget"
      ),

    category:
      budget.category ||
      "Other",

    amount: toAmount(
      budget.amount
    ),

    month:
      budget.month ||
      new Date()
        .toISOString()
        .slice(0, 7),

    note:
      budget.note ||
      "",

    createdAt: now,

    updatedAt: now,
  };

  const updated = [
    newBudget,
    ...budgets,
  ];

  saveBudgets(updated);

  return newBudget;
}

export function updateBudget(
  id,
  updates = {}
) {
  const budgets =
    getBudgets();

  const updated =
    budgets.map((budget) =>
      String(budget.id) ===
      String(id)
        ? {
            ...budget,

            ...updates,

            id: budget.id,

            amount:
              updates.amount !==
              undefined
                ? toAmount(
                    updates.amount
                  )
                : budget.amount,

            updatedAt:
              new Date().toISOString(),
          }
        : budget
    );

  saveBudgets(updated);

  return updated;
}

export function deleteBudget(
  id
) {
  const budgets =
    getBudgets();

  const updated =
    budgets.filter(
      (budget) =>
        String(budget.id) !==
        String(id)
    );

  saveBudgets(updated);

  return updated;
}

// ============================================================
// SAVINGS GOALS
// ============================================================

export function getSavingsGoals() {
  return readArray(
    SAVINGS_GOALS_KEY
  );
}

export function saveSavingsGoals(
  goals
) {
  return writeArray(
    SAVINGS_GOALS_KEY,
    goals
  );
}

export function addSavingsGoal(
  goal = {}
) {
  const goals =
    getSavingsGoals();

  const now =
    new Date().toISOString();

  const target = toAmount(
    goal.targetAmount ??
      goal.goalAmount ??
      goal.target
  );

  const saved = toAmount(
    goal.currentSavings ??
      goal.savedAmount ??
      goal.currentAmount
  );

  const newGoal = {
    id:
      goal.id ||
      createFinanceId(
        "saving"
      ),

    name:
      goal.name ||
      goal.title ||
      "Savings Goal",

    targetAmount: target,

    currentSavings: Math.min(
      saved,
      target || saved
    ),

    deadline:
      goal.deadline ||
      "",

    category:
      goal.category ||
      "General",

    note:
      goal.note ||
      "",

    createdAt: now,

    updatedAt: now,
  };

  const updated = [
    newGoal,
    ...goals,
  ];

  saveSavingsGoals(updated);

  return newGoal;
}

export function updateSavingsGoal(
  id,
  updates = {}
) {
  const goals =
    getSavingsGoals();

  const updated =
    goals.map((goal) => {
      if (
        String(goal.id) !==
        String(id)
      ) {
        return goal;
      }

      const target =
        updates.targetAmount !==
        undefined
          ? toAmount(
              updates.targetAmount
            )
          : toAmount(
              goal.targetAmount
            );

      const saved =
        updates.currentSavings !==
        undefined
          ? toAmount(
              updates.currentSavings
            )
          : toAmount(
              goal.currentSavings
            );

      return {
        ...goal,

        ...updates,

        id: goal.id,

        targetAmount: target,

        currentSavings:
          target > 0
            ? Math.min(
                saved,
                target
              )
            : saved,

        updatedAt:
          new Date().toISOString(),
      };
    });

  saveSavingsGoals(updated);

  return updated;
}

export function deleteSavingsGoal(
  id
) {
  const goals =
    getSavingsGoals();

  const updated =
    goals.filter(
      (goal) =>
        String(goal.id) !==
        String(id)
    );

  saveSavingsGoals(updated);

  return updated;
}

// ============================================================
// FINANCE SUMMARY
// ============================================================

export function getFinanceSummary() {
  const transactions =
    getTransactions();

  const budgets =
    getBudgets();

  const savingsGoals =
    getSavingsGoals();

  let income = 0;
  let expenses = 0;

  transactions.forEach(
    (transaction) => {
      const amount =
        toAmount(
          transaction.amount
        );

      if (
        String(
          transaction.type
        ).toLowerCase() ===
        "income"
      ) {
        income += amount;
      } else {
        expenses += amount;
      }
    }
  );

  const balance =
    income - expenses;

  const totalBudget =
    budgets.reduce(
      (sum, budget) =>
        sum +
        toAmount(
          budget.amount
        ),
      0
    );

  const totalSavingsTarget =
    savingsGoals.reduce(
      (sum, goal) =>
        sum +
        toAmount(
          goal.targetAmount
        ),
      0
    );

  const totalSaved =
    savingsGoals.reduce(
      (sum, goal) =>
        sum +
        toAmount(
          goal.currentSavings
        ),
      0
    );

  return {
    income,

    expenses,

    balance,

    transactionCount:
      transactions.length,

    totalBudget,

    totalSavingsTarget,

    totalSaved,

    remainingSavings:
      Math.max(
        totalSavingsTarget -
          totalSaved,
        0
      ),
  };
}

// ============================================================
// CLEAR ALL FINANCE DATA
// ============================================================

export function clearFinanceData() {
  localStorage.removeItem(
    TRANSACTIONS_KEY
  );

  localStorage.removeItem(
    BUDGETS_KEY
  );

  localStorage.removeItem(
    SAVINGS_GOALS_KEY
  );

  window.dispatchEvent(
    new CustomEvent(
      "financeDataUpdated"
    )
  );
}

// ============================================================
// STORAGE KEYS
// ============================================================

export {
  TRANSACTIONS_KEY,
  BUDGETS_KEY,
  SAVINGS_GOALS_KEY,
};