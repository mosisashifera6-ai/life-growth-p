// =====================================================
// FINANCE STORAGE
// =====================================================

const TRANSACTIONS_KEY = "lifeGrowth_finance_transactions";

// =====================================================
// GET TRANSACTIONS
// =====================================================

export const getTransactions = () => {
  try {
    const saved = localStorage.getItem(
      TRANSACTIONS_KEY
    );

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed
      : [];
  } catch (error) {
    console.error(
      "Failed to load finance transactions:",
      error
    );

    return [];
  }
};

// =====================================================
// SAVE TRANSACTIONS
// =====================================================

export const saveTransactions = (transactions) => {
  try {
    localStorage.setItem(
      TRANSACTIONS_KEY,
      JSON.stringify(transactions)
    );

    return true;
  } catch (error) {
    console.error(
      "Failed to save finance transactions:",
      error
    );

    return false;
  }
};

// =====================================================
// ADD TRANSACTION
// =====================================================

export const addTransaction = (transaction) => {
  const transactions = getTransactions();

  const newTransaction = {
    id: Date.now(),
    type: transaction.type || "expense",
    amount: Number(transaction.amount) || 0,
    category: transaction.category || "Other",
    date:
      transaction.date ||
      new Date().toISOString().split("T")[0],
    note: transaction.note || "",
    createdAt: new Date().toISOString(),
  };

  const updatedTransactions = [
    newTransaction,
    ...transactions,
  ];

  saveTransactions(updatedTransactions);

  return newTransaction;
};

// =====================================================
// UPDATE TRANSACTION
// =====================================================

export const updateTransaction = (
  transactionId,
  updates
) => {
  const transactions = getTransactions();

  const updatedTransactions = transactions.map(
    (transaction) =>
      transaction.id === transactionId
        ? {
            ...transaction,
            ...updates,
            amount:
              updates.amount !== undefined
                ? Number(updates.amount) || 0
                : transaction.amount,
            updatedAt:
              new Date().toISOString(),
          }
        : transaction
  );

  saveTransactions(updatedTransactions);

  return updatedTransactions;
};

// =====================================================
// DELETE TRANSACTION
// =====================================================

export const deleteTransaction = (
  transactionId
) => {
  const transactions = getTransactions();

  const updatedTransactions =
    transactions.filter(
      (transaction) =>
        transaction.id !== transactionId
    );

  saveTransactions(updatedTransactions);

  return updatedTransactions;
};

// =====================================================
// CLEAR ALL TRANSACTIONS
// =====================================================

export const clearTransactions = () => {
  localStorage.removeItem(
    TRANSACTIONS_KEY
  );
};

// =====================================================
// EXPORT STORAGE KEY
// =====================================================

export { TRANSACTIONS_KEY };