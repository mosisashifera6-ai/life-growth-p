import { useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./Finance.css";

/* =========================================================
   STORAGE
========================================================= */

const TRANSACTION_KEY = "lifeGrowth_transactions";
const SAVINGS_KEY = "lifeGrowth_savingsGoals";

/* =========================================================
   TRANSLATIONS
========================================================= */

const TEXT = {
  en: {
    finance: "Finance",
    subtitle: "Take control of your money and build your future.",
    overview: "Overview",
    balance: "Balance",
    totalBalance: "Total balance",
    income: "Income",
    expense: "Expense",
    expenses: "Expenses",
    savings: "Savings",
    saved: "Saved",
    target: "Target",
    remaining: "remaining",
    progress: "Progress",
    transactions: "Transactions",
    recentTransactions: "Recent transactions",
    savingsGoals: "Savings goals",
    monthlyOverview: "Monthly overview",
    financialHealth: "Financial health",
    thisMonth: "This month",
    allTime: "All time",
    moneyIn: "Money in",
    moneyOut: "Money out",
    addTransaction: "Add transaction",
    addIncome: "Add income",
    addExpense: "Add expense",
    createGoal: "Create savings goal",
    addSavings: "Add savings",
    amount: "Amount",
    title: "Title",
    category: "Category",
    date: "Date",
    notes: "Notes",
    goalName: "Goal name",
    goalAmount: "Target amount",
    currentSavings: "Current savings",
    cancel: "Cancel",
    save: "Save",
    create: "Create",
    delete: "Delete",
    close: "Close",
    confirmDelete: "Are you sure you want to delete this?",
    noTransactions: "No transactions yet",
    noTransactionsText:
      "Add your first income or expense to start tracking your finances.",
    noGoals: "No savings goals yet",
    noGoalsText:
      "Create a savings goal and start building your future.",
    positive:
      "Your income is higher than your expenses. Keep going.",
    negative:
      "Your expenses are higher than your income. Review your spending.",
    balanced:
      "Your income and expenses are currently balanced.",
    start:
      "Add transactions to understand your financial health.",
    today: "Today",
    yesterday: "Yesterday",
    incomeLabel: "Income",
    expenseLabel: "Expense",
    description: "Description",
    quickAdd: "Quick add",
    financialSummary: "Financial summary",
    totalTransactions: "Total transactions",
    goalCreated: "Goal",
    noData: "No data",
  },

  om: {
    finance: "Maallaqa",
    subtitle:
      "Maallaqa kee to'adhu; fuuldura kee ijaari.",
    overview: "Cuunfaa",
    balance: "Haftee",
    totalBalance: "Haftee waliigalaa",
    income: "Galii",
    expense: "Baasi",
    expenses: "Baasiilee",
    savings: "Qusannaa",
    saved: "Qusame",
    target: "Kaayyoo",
    remaining: "hafe",
    progress: "Adeemsa",
    transactions: "Galmeewwan",
    recentTransactions: "Galmeewwan dhihoo",
    savingsGoals: "Kaayyoo qusannaa",
    monthlyOverview: "Cuunfaa ji'aa",
    financialHealth: "Haala maallaqaa",
    thisMonth: "Ji'a kana",
    allTime: "Yeroo hunda",
    moneyIn: "Maallaqa seene",
    moneyOut: "Maallaqa ba'e",
    addTransaction: "Galmee dabali",
    addIncome: "Galii dabali",
    addExpense: "Baasi dabali",
    createGoal: "Kaayyoo qusannaa uumi",
    addSavings: "Qusannaa dabali",
    amount: "Hanga",
    title: "Maqaa",
    category: "Ramaddii",
    date: "Guyyaa",
    notes: "Yaada",
    goalName: "Maqaa kaayyoo",
    goalAmount: "Hanga kaayyoo",
    currentSavings: "Qusannaa amma jiru",
    cancel: "Haqi",
    save: "Olkaa'i",
    create: "Uumi",
    delete: "Haqi",
    close: "Cufi",
    confirmDelete: "Dhugumaan kana haq’uu barbaaddaa?",
    noTransactions: "Hanga ammaatti galmeen hin jiru",
    noTransactionsText:
      "Maallaqa kee hordofuuf galii ykn baasi kee jalqaba galmeessi.",
    noGoals: "Kaayyoon qusannaa hin jiru",
    noGoalsText:
      "Kaayyoo qusannaa uumiitii fuuldura kee ijaari.",
    positive:
      "Galiin kee baasi kee caala. Akkasuma itti fufi.",
    negative:
      "Baasiin kee galii kee caala. Baasii kee irra deebi'i ilaali.",
    balanced:
      "Galii fi baasiin kee yeroo ammaa walqixa.",
    start:
      "Haala maallaqaa kee hubachuuf galmeewwan dabali.",
    today: "Har'a",
    yesterday: "Kaleessa",
    incomeLabel: "Galii",
    expenseLabel: "Baasi",
    description: "Ibsa",
    quickAdd: "Saffisaan dabali",
    financialSummary: "Cuunfaa maallaqaa",
    totalTransactions: "Galmeewwan waliigalaa",
    goalCreated: "Kaayyoo",
    noData: "Odeeffannoo hin jiru",
  },

  am: {
    finance: "ፋይናንስ",
    subtitle:
      "ገንዘብዎን ይቆጣጠሩ እና የወደፊትዎን ይገንቡ።",
    overview: "አጠቃላይ እይታ",
    balance: "ቀሪ ሂሳብ",
    totalBalance: "ጠቅላላ ቀሪ ሂሳብ",
    income: "ገቢ",
    expense: "ወጪ",
    expenses: "ወጪዎች",
    savings: "ቁጠባ",
    saved: "የተቆጠበ",
    target: "ዒላማ",
    remaining: "ቀሪ",
    progress: "እድገት",
    transactions: "ግብይቶች",
    recentTransactions: "የቅርብ ጊዜ ግብይቶች",
    savingsGoals: "የቁጠባ ግቦች",
    monthlyOverview: "የወር አጠቃላይ እይታ",
    financialHealth: "የፋይናንስ ሁኔታ",
    thisMonth: "በዚህ ወር",
    allTime: "ከሁሉም ጊዜ",
    moneyIn: "የገባ ገንዘብ",
    moneyOut: "የወጣ ገንዘብ",
    addTransaction: "ግብይት ያክሉ",
    addIncome: "ገቢ ያክሉ",
    addExpense: "ወጪ ያክሉ",
    createGoal: "የቁጠባ ግብ ይፍጠሩ",
    addSavings: "ቁጠባ ያክሉ",
    amount: "መጠን",
    title: "ስም",
    category: "ምድብ",
    date: "ቀን",
    notes: "ማስታወሻ",
    goalName: "የግብ ስም",
    goalAmount: "የግብ መጠን",
    currentSavings: "የአሁኑ ቁጠባ",
    cancel: "ሰርዝ",
    save: "አስቀምጥ",
    create: "ፍጠር",
    delete: "ሰርዝ",
    close: "ዝጋ",
    confirmDelete: "ይህን ለማጥፋት እርግጠኛ ነዎት?",
    noTransactions: "እስካሁን ምንም ግብይት የለም",
    noTransactionsText:
      "የፋይናንስ ክትትልዎን ለመጀመር ገቢ ወይም ወጪ ያክሉ።",
    noGoals: "እስካሁን የቁጠባ ግብ የለም",
    noGoalsText:
      "የቁጠባ ግብ ይፍጠሩ እና የወደፊትዎን ይገንቡ።",
    positive:
      "ገቢዎ ከወጪዎ ይበልጣል። እንዲሁ ይቀጥሉ።",
    negative:
      "ወጪዎ ከገቢዎ ይበልጣል። ወጪዎን እንደገና ይመልከቱ።",
    balanced:
      "ገቢዎ እና ወጪዎ በአሁኑ ጊዜ ሚዛናዊ ናቸው።",
    start:
      "የፋይናንስ ሁኔታዎን ለመረዳት ግብይቶችን ያክሉ።",
    today: "ዛሬ",
    yesterday: "ትናንት",
    incomeLabel: "ገቢ",
    expenseLabel: "ወጪ",
    description: "መግለጫ",
    quickAdd: "ፈጣን መደመር",
    financialSummary: "የፋይናንስ ማጠቃለያ",
    totalTransactions: "ጠቅላላ ግብይቶች",
    goalCreated: "ግብ",
    noData: "ምንም መረጃ የለም",
  },
};

/* =========================================================
   HELPERS
========================================================= */

function readArray(key) {
  try {
    const value = localStorage.getItem(key);

    if (!value) return [];

    const parsed = JSON.parse(value);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function makeId() {
  if (
    typeof crypto !== "undefined" &&
    crypto.randomUUID
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

function todayInput() {
  return new Date()
    .toISOString()
    .split("T")[0];
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "ETB",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function formatDate(value, text) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const now = new Date();

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const target = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  const days =
    (today.getTime() - target.getTime()) /
    86400000;

  if (days === 0) return text.today;

  if (days === 1) return text.yesterday;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

/* =========================================================
   ICON
========================================================= */

function Icon({ type }) {
  const icons = {
    wallet: "◈",
    income: "↗",
    expense: "↘",
    savings: "◇",
    transaction: "↔",
    health: "✦",
    close: "×",
    plus: "+",
    trash: "⌫",
  };

  return (
    <span aria-hidden="true">
      {icons[type] || "•"}
    </span>
  );
}

/* =========================================================
   FINANCE
========================================================= */

export default function Finance() {
  const { language } = useLanguage();

  const text = TEXT[language] || TEXT.en;

  const [transactions, setTransactions] =
    useState(() =>
      readArray(TRANSACTION_KEY)
    );

  const [savingsGoals, setSavingsGoals] =
    useState(() =>
      readArray(SAVINGS_KEY)
    );

  const [modal, setModal] = useState(null);

  const [transactionForm, setTransactionForm] =
    useState({
      type: "expense",
      title: "",
      amount: "",
      category: "",
      date: todayInput(),
      notes: "",
    });

  const [goalForm, setGoalForm] = useState({
    name: "",
    target: "",
    current: "",
  });

  const [selectedGoal, setSelectedGoal] =
    useState(null);

  const [savingAmount, setSavingAmount] =
    useState("");

  /* =======================================================
     STORAGE SAVE
  ======================================================= */

  function saveTransactions(data) {
    setTransactions(data);

    localStorage.setItem(
      TRANSACTION_KEY,
      JSON.stringify(data)
    );
  }

  function saveGoals(data) {
    setSavingsGoals(data);

    localStorage.setItem(
      SAVINGS_KEY,
      JSON.stringify(data)
    );
  }

  /* =======================================================
     TOTALS
  ======================================================= */

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach((item) => {
      const amount = Number(item.amount) || 0;

      if (item.type === "income") {
        income += amount;
      }

      if (item.type === "expense") {
        expense += amount;
      }
    });

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  /* =======================================================
     MONTH
  ======================================================= */

  const monthly = useMemo(() => {
    const now = new Date();

    let income = 0;
    let expense = 0;

    transactions.forEach((item) => {
      const date = new Date(
        item.date || item.createdAt
      );

      if (Number.isNaN(date.getTime())) return;

      if (
        date.getMonth() !== now.getMonth() ||
        date.getFullYear() !== now.getFullYear()
      ) {
        return;
      }

      const amount = Number(item.amount) || 0;

      if (item.type === "income") {
        income += amount;
      }

      if (item.type === "expense") {
        expense += amount;
      }
    });

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  /* =======================================================
     SAVINGS
  ======================================================= */

  const totalSavings = useMemo(() => {
    return savingsGoals.reduce(
      (sum, goal) =>
        sum +
        Number(
          goal.currentSavings || 0
        ),
      0
    );
  }, [savingsGoals]);

  /* =======================================================
     RECENT
  ======================================================= */

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort(
        (a, b) =>
          new Date(
            b.date || b.createdAt || 0
          ) -
          new Date(
            a.date || a.createdAt || 0
          )
      )
      .slice(0, 8);
  }, [transactions]);

  /* =======================================================
     CHART
  ======================================================= */

  const chartMax = Math.max(
    monthly.income,
    monthly.expense,
    1
  );

  const incomeWidth =
    monthly.income > 0
      ? (monthly.income / chartMax) * 100
      : 2;

  const expenseWidth =
    monthly.expense > 0
      ? (monthly.expense / chartMax) * 100
      : 2;

  /* =======================================================
     HEALTH
  ======================================================= */

  const health =
    transactions.length === 0
      ? "neutral"
      : totals.balance > 0
      ? "positive"
      : totals.balance < 0
      ? "negative"
      : "balanced";

  const healthText =
    health === "positive"
      ? text.positive
      : health === "negative"
      ? text.negative
      : health === "balanced"
      ? text.balanced
      : text.start;

  /* =======================================================
     ADD TRANSACTION
  ======================================================= */

  function handleTransactionSubmit(event) {
    event.preventDefault();

    const amount = Number(
      transactionForm.amount
    );

    if (
      !transactionForm.title.trim() ||
      !amount ||
      amount <= 0
    ) {
      return;
    }

    const newTransaction = {
      id: makeId(),
      type: transactionForm.type,
      title: transactionForm.title.trim(),
      amount,
      category:
        transactionForm.category.trim() ||
        (transactionForm.type === "income"
          ? text.incomeLabel
          : text.expenseLabel),
      date:
        transactionForm.date ||
        todayInput(),
      notes: transactionForm.notes.trim(),
      createdAt: new Date().toISOString(),
    };

    saveTransactions([
      newTransaction,
      ...transactions,
    ]);

    setTransactionForm({
      type: "expense",
      title: "",
      amount: "",
      category: "",
      date: todayInput(),
      notes: "",
    });

    setModal(null);
  }

  /* =======================================================
     DELETE TRANSACTION
  ======================================================= */

  function deleteTransaction(id) {
    const confirmed = window.confirm(
      text.confirmDelete
    );

    if (!confirmed) return;

    saveTransactions(
      transactions.filter(
        (item) => item.id !== id
      )
    );
  }

  /* =======================================================
     CREATE GOAL
  ======================================================= */

  function handleGoalSubmit(event) {
    event.preventDefault();

    const target = Number(goalForm.target);
    const current = Number(goalForm.current) || 0;

    if (
      !goalForm.name.trim() ||
      !target ||
      target <= 0
    ) {
      return;
    }

    const goal = {
      id: makeId(),
      name: goalForm.name.trim(),
      goalAmount: target,
      currentSavings: Math.max(
        current,
        0
      ),
      createdAt: new Date().toISOString(),
    };

    saveGoals([
      goal,
      ...savingsGoals,
    ]);

    setGoalForm({
      name: "",
      target: "",
      current: "",
    });

    setModal(null);
  }

  /* =======================================================
     ADD SAVINGS
  ======================================================= */

  function handleAddSavings(event) {
    event.preventDefault();

    const amount = Number(savingAmount);

    if (!amount || amount <= 0) return;

    const updated = savingsGoals.map(
      (goal) => {
        if (goal.id !== selectedGoal.id) {
          return goal;
        }

        return {
          ...goal,
          currentSavings:
            Number(
              goal.currentSavings || 0
            ) + amount,
        };
      }
    );

    saveGoals(updated);

    setSavingAmount("");
    setSelectedGoal(null);
    setModal(null);
  }

  /* =======================================================
     DELETE GOAL
  ======================================================= */

  function deleteGoal(id) {
    const confirmed = window.confirm(
      text.confirmDelete
    );

    if (!confirmed) return;

    saveGoals(
      savingsGoals.filter(
        (goal) => goal.id !== id
      )
    );
  }

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <main className="finance-page">
      <div className="finance-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="finance-header">
          <div>
            <div className="finance-kicker">
              <span />
              LIFE GROWTH
            </div>

            <h1>{text.finance}</h1>

            <p>{text.subtitle}</p>
          </div>

          <button
            className="finance-main-action"
            onClick={() =>
              setModal("transaction")
            }
          >
            <Icon type="plus" />
            {text.addTransaction}
          </button>
        </header>

        {/* =================================================
            BALANCE
        ================================================= */}

        <section className="finance-hero">

          <div className="hero-content">

            <div className="hero-label">
              <Icon type="wallet" />
              {text.totalBalance}
            </div>

            <div
              className={`hero-balance ${
                totals.balance < 0
                  ? "is-negative"
                  : ""
              }`}
            >
              {formatMoney(
                totals.balance
              )}
            </div>

            <div className="hero-bottom">
              <span>
                {text.allTime}
              </span>

              <span
                className={
                  totals.balance >= 0
                    ? "positive-text"
                    : "negative-text"
                }
              >
                {totals.balance >= 0
                  ? "+"
                  : ""}
                {formatMoney(
                  totals.balance
                )}
              </span>
            </div>

          </div>

          <div className="hero-orbit">
            <span />
            <span />
            <span />
          </div>

        </section>

        {/* =================================================
            STAT CARDS
        ================================================= */}

        <section className="finance-stats">

          <article className="finance-stat income-card">
            <div className="stat-icon">
              <Icon type="income" />
            </div>

            <div className="stat-content">
              <span>{text.income}</span>

              <strong>
                {formatMoney(
                  totals.income
                )}
              </strong>

              <small>
                {text.moneyIn}
              </small>
            </div>
          </article>

          <article className="finance-stat expense-card">
            <div className="stat-icon">
              <Icon type="expense" />
            </div>

            <div className="stat-content">
              <span>{text.expenses}</span>

              <strong>
                {formatMoney(
                  totals.expense
                )}
              </strong>

              <small>
                {text.moneyOut}
              </small>
            </div>
          </article>

          <article className="finance-stat savings-card">
            <div className="stat-icon">
              <Icon type="savings" />
            </div>

            <div className="stat-content">
              <span>{text.savings}</span>

              <strong>
                {formatMoney(
                  totalSavings
                )}
              </strong>

              <small>
                {savingsGoals.length}{" "}
                {text.savingsGoals}
              </small>
            </div>
          </article>

        </section>

        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <section className="quick-actions">

          <button
            onClick={() => {
              setTransactionForm({
                type: "income",
                title: "",
                amount: "",
                category: "",
                date: todayInput(),
                notes: "",
              });

              setModal("transaction");
            }}
          >
            <span className="quick-icon income">
              <Icon type="income" />
            </span>

            <span>
              <strong>
                {text.addIncome}
              </strong>

              <small>
                {text.moneyIn}
              </small>
            </span>

            <b>+</b>
          </button>

          <button
            onClick={() => {
              setTransactionForm({
                type: "expense",
                title: "",
                amount: "",
                category: "",
                date: todayInput(),
                notes: "",
              });

              setModal("transaction");
            }}
          >
            <span className="quick-icon expense">
              <Icon type="expense" />
            </span>

            <span>
              <strong>
                {text.addExpense}
              </strong>

              <small>
                {text.moneyOut}
              </small>
            </span>

            <b>+</b>
          </button>

          <button
            onClick={() =>
              setModal("goal")
            }
          >
            <span className="quick-icon savings">
              <Icon type="savings" />
            </span>

            <span>
              <strong>
                {text.createGoal}
              </strong>

              <small>
                {text.savingsGoals}
              </small>
            </span>

            <b>+</b>
          </button>

        </section>

        {/* =================================================
            MAIN CONTENT
        ================================================= */}

        <section className="finance-grid">

          {/* MONTH */}
          <article className="finance-panel monthly-panel">

            <div className="panel-heading">
              <div>
                <span>
                  {text.thisMonth}
                </span>

                <h2>
                  {text.monthlyOverview}
                </h2>
              </div>

              <div className="panel-badge">
                {text.currentMonth}
              </div>
            </div>

            <div className="comparison">

              <div className="comparison-row">
                <div>
                  <span className="comparison-name">
                    <i className="green-dot" />
                    {text.income}
                  </span>

                  <strong>
                    {formatMoney(
                      monthly.income
                    )}
                  </strong>
                </div>

                <span>
                  {Math.round(
                    incomeWidth
                  )}%
                </span>
              </div>

              <div className="comparison-track">
                <div
                  className="income-fill"
                  style={{
                    width: `${incomeWidth}%`,
                  }}
                />
              </div>

              <div className="comparison-row">
                <div>
                  <span className="comparison-name">
                    <i className="red-dot" />
                    {text.expenses}
                  </span>

                  <strong>
                    {formatMoney(
                      monthly.expense
                    )}
                  </strong>
                </div>

                <span>
                  {Math.round(
                    expenseWidth
                  )}%
                </span>
              </div>

              <div className="comparison-track">
                <div
                  className="expense-fill"
                  style={{
                    width: `${expenseWidth}%`,
                  }}
                />
              </div>

            </div>

            <div className="monthly-balance">
              <span>
                {text.balance}
              </span>

              <strong
                className={
                  monthly.balance >= 0
                    ? "positive-text"
                    : "negative-text"
                }
              >
                {monthly.balance >= 0
                  ? "+"
                  : ""}
                {formatMoney(
                  monthly.balance
                )}
              </strong>
            </div>

          </article>

          {/* HEALTH */}
          <article
            className={`finance-panel health-panel ${health}`}
          >
            <div className="panel-heading">
              <div>
                <span>
                  {text.overview}
                </span>

                <h2>
                  {text.financialHealth}
                </h2>
              </div>

              <div className="health-icon">
                <Icon type="health" />
              </div>
            </div>

            <div
              className={`health-status ${health}`}
            >
              {health === "positive"
                ? "GOOD"
                : health === "negative"
                ? "REVIEW"
                : health === "balanced"
                ? "BALANCED"
                : "START"}
            </div>

            <p className="health-message">
              {healthText}
            </p>

            <div className="health-values">
              <div>
                <span>{text.income}</span>
                <strong>
                  {formatMoney(
                    totals.income
                  )}
                </strong>
              </div>

              <div>
                <span>{text.expenses}</span>
                <strong>
                  {formatMoney(
                    totals.expense
                  )}
                </strong>
              </div>
            </div>
          </article>

        </section>

        {/* =================================================
            TRANSACTIONS
        ================================================= */}

        <section className="finance-panel transactions-panel">

          <div className="panel-heading">
            <div>
              <span>
                {text.overview}
              </span>

              <h2>
                {text.recentTransactions}
              </h2>
            </div>

            <span className="count-badge">
              {transactions.length}
            </span>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Icon type="transaction" />
              </div>

              <h3>
                {text.noTransactions}
              </h3>

              <p>
                {text.noTransactionsText}
              </p>

              <button
                onClick={() =>
                  setModal("transaction")
                }
              >
                {text.addTransaction}
              </button>
            </div>
          ) : (
            <div className="transaction-list">

              {recentTransactions.map(
                (transaction) => {
                  const isIncome =
                    transaction.type ===
                    "income";

                  return (
                    <div
                      className="transaction-row"
                      key={transaction.id}
                    >

                      <div
                        className={`transaction-icon ${
                          isIncome
                            ? "income"
                            : "expense"
                        }`}
                      >
                        <Icon
                          type={
                            isIncome
                              ? "income"
                              : "expense"
                          }
                        />
                      </div>

                      <div className="transaction-info">
                        <strong>
                          {transaction.title}
                        </strong>

                        <span>
                          {transaction.category ||
                            (isIncome
                              ? text.incomeLabel
                              : text.expenseLabel)}
                        </span>
                      </div>

                      <span className="transaction-date">
                        {formatDate(
                          transaction.date,
                          text
                        )}
                      </span>

                      <strong
                        className={`transaction-amount ${
                          isIncome
                            ? "positive-text"
                            : "negative-text"
                        }`}
                      >
                        {isIncome
                          ? "+"
                          : "-"}
                        {formatMoney(
                          Math.abs(
                            Number(
                              transaction.amount
                            )
                          )
                        )}
                      </strong>

                      <button
                        className="delete-button"
                        onClick={() =>
                          deleteTransaction(
                            transaction.id
                          )
                        }
                        title={text.delete}
                      >
                        <Icon type="trash" />
                      </button>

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

        <section className="finance-panel goals-panel">

          <div className="panel-heading">
            <div>
              <span>
                {text.savings}
              </span>

              <h2>
                {text.savingsGoals}
              </h2>
            </div>

            <button
              className="small-action"
              onClick={() =>
                setModal("goal")
              }
            >
              <Icon type="plus" />
              {text.create}
            </button>
          </div>

          {savingsGoals.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Icon type="savings" />
              </div>

              <h3>
                {text.noGoals}
              </h3>

              <p>
                {text.noGoalsText}
              </p>

              <button
                onClick={() =>
                  setModal("goal")
                }
              >
                {text.createGoal}
              </button>
            </div>
          ) : (
            <div className="goals-grid">

              {savingsGoals.map((goal) => {
                const target =
                  Number(
                    goal.goalAmount
                  ) || 0;

                const current =
                  Number(
                    goal.currentSavings
                  ) || 0;

                const percentage =
                  target > 0
                    ? Math.min(
                        Math.round(
                          (current /
                            target) *
                            100
                        ),
                        100
                      )
                    : 0;

                const remaining =
                  Math.max(
                    target - current,
                    0
                  );

                return (
                  <article
                    className="goal-card"
                    key={goal.id}
                  >

                    <div className="goal-header">
                      <div className="goal-symbol">
                        <Icon type="savings" />
                      </div>

                      <div>
                        <strong>
                          {goal.name}
                        </strong>

                        <span>
                          {percentage}%{" "}
                          {text.progress}
                        </span>
                      </div>

                      <button
                        className="goal-delete"
                        onClick={() =>
                          deleteGoal(
                            goal.id
                          )
                        }
                      >
                        ×
                      </button>
                    </div>

                    <div className="goal-track">
                      <div
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>

                    <div className="goal-money">
                      <div>
                        <strong>
                          {formatMoney(
                            current
                          )}
                        </strong>

                        <span>
                          {text.saved}
                        </span>
                      </div>

                      <div>
                        <strong>
                          {formatMoney(
                            target
                          )}
                        </strong>

                        <span>
                          {text.target}
                        </span>
                      </div>
                    </div>

                    <div className="goal-footer">
                      <span>
                        {formatMoney(
                          remaining
                        )}{" "}
                        {text.remaining}
                      </span>

                      <button
                        onClick={() => {
                          setSelectedGoal(
                            goal
                          );
                          setSavingAmount("");
                          setModal(
                            "savings"
                          );
                        }}
                      >
                        + {text.addSavings}
                      </button>
                    </div>

                  </article>
                );
              })}

            </div>
          )}

        </section>

      </div>

      {/* =====================================================
          TRANSACTION MODAL
      ===================================================== */}

      {modal === "transaction" && (
        <div
          className="finance-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModal(null);
            }
          }}
        >
          <form
            className="finance-modal"
            onSubmit={
              handleTransactionSubmit
            }
          >

            <div className="modal-header">
              <div>
                <span>
                  {text.quickAdd}
                </span>

                <h2>
                  {text.addTransaction}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setModal(null)
                }
              >
                <Icon type="close" />
              </button>
            </div>

            <div className="type-switch">
              <button
                type="button"
                className={
                  transactionForm.type ===
                  "income"
                    ? "active income"
                    : ""
                }
                onClick={() =>
                  setTransactionForm(
                    (prev) => ({
                      ...prev,
                      type: "income",
                    })
                  )
                }
              >
                ↗ {text.income}
              </button>

              <button
                type="button"
                className={
                  transactionForm.type ===
                  "expense"
                    ? "active expense"
                    : ""
                }
                onClick={() =>
                  setTransactionForm(
                    (prev) => ({
                      ...prev,
                      type: "expense",
                    })
                  )
                }
              >
                ↘ {text.expense}
              </button>
            </div>

            <div className="form-grid">

              <label>
                <span>{text.title}</span>

                <input
                  type="text"
                  value={
                    transactionForm.title
                  }
                  onChange={(event) =>
                    setTransactionForm(
                      (prev) => ({
                        ...prev,
                        title:
                          event.target
                            .value,
                      })
                    )
                  }
                  placeholder={
                    text.description
                  }
                  required
                />
              </label>

              <label>
                <span>{text.amount}</span>

                <input
                  type="number"
                  min="0"
                  step="1"
                  value={
                    transactionForm.amount
                  }
                  onChange={(event) =>
                    setTransactionForm(
                      (prev) => ({
                        ...prev,
                        amount:
                          event.target
                            .value,
                      })
                    )
                  }
                  placeholder="0"
                  required
                />
              </label>

              <label>
                <span>{text.category}</span>

                <input
                  type="text"
                  value={
                    transactionForm.category
                  }
                  onChange={(event) =>
                    setTransactionForm(
                      (prev) => ({
                        ...prev,
                        category:
                          event.target
                            .value,
                      })
                    )
                  }
                  placeholder={
                    text.category
                  }
                />
              </label>

              <label>
                <span>{text.date}</span>

                <input
                  type="date"
                  value={
                    transactionForm.date
                  }
                  onChange={(event) =>
                    setTransactionForm(
                      (prev) => ({
                        ...prev,
                        date:
                          event.target
                            .value,
                      })
                    )
                  }
                />
              </label>

            </div>

            <label className="full-field">
              <span>{text.notes}</span>

              <textarea
                value={
                  transactionForm.notes
                }
                onChange={(event) =>
                  setTransactionForm(
                    (prev) => ({
                      ...prev,
                      notes:
                        event.target
                          .value,
                    })
                  )
                }
                rows="3"
              />
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setModal(null)
                }
              >
                {text.cancel}
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                {text.save}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* =====================================================
          GOAL MODAL
      ===================================================== */}

      {modal === "goal" && (
        <div
          className="finance-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModal(null);
            }
          }}
        >
          <form
            className="finance-modal"
            onSubmit={handleGoalSubmit}
          >

            <div className="modal-header">
              <div>
                <span>
                  {text.savings}
                </span>

                <h2>
                  {text.createGoal}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setModal(null)
                }
              >
                <Icon type="close" />
              </button>
            </div>

            <div className="form-grid">

              <label className="full-width">
                <span>{text.goalName}</span>

                <input
                  type="text"
                  value={goalForm.name}
                  onChange={(event) =>
                    setGoalForm(
                      (prev) => ({
                        ...prev,
                        name:
                          event.target
                            .value,
                      })
                    )
                  }
                  placeholder="My new goal"
                  required
                />
              </label>

              <label>
                <span>
                  {text.goalAmount}
                </span>

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={goalForm.target}
                  onChange={(event) =>
                    setGoalForm(
                      (prev) => ({
                        ...prev,
                        target:
                          event.target
                            .value,
                      })
                    )
                  }
                  placeholder="0"
                  required
                />
              </label>

              <label>
                <span>
                  {text.currentSavings}
                </span>

                <input
                  type="number"
                  min="0"
                  step="1"
                  value={
                    goalForm.current
                  }
                  onChange={(event) =>
                    setGoalForm(
                      (prev) => ({
                        ...prev,
                        current:
                          event.target
                            .value,
                      })
                    )
                  }
                  placeholder="0"
                />
              </label>

            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setModal(null)
                }
              >
                {text.cancel}
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                {text.create}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* =====================================================
          SAVINGS MODAL
      ===================================================== */}

      {modal === "savings" &&
        selectedGoal && (
          <div
            className="finance-modal-overlay"
            onMouseDown={(event) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                setModal(null);
              }
            }}
          >
            <form
              className="finance-modal compact-modal"
              onSubmit={
                handleAddSavings
              }
            >

              <div className="modal-header">
                <div>
                  <span>
                    {text.savings}
                  </span>

                  <h2>
                    {selectedGoal.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setModal(null)
                  }
                >
                  <Icon type="close" />
                </button>
              </div>

              <div className="saving-current">
                <span>
                  {text.saved}
                </span>

                <strong>
                  {formatMoney(
                    selectedGoal.currentSavings
                  )}
                </strong>
              </div>

              <label className="full-width">
                <span>
                  {text.addSavings}
                </span>

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={savingAmount}
                  onChange={(event) =>
                    setSavingAmount(
                      event.target.value
                    )
                  }
                  placeholder="0"
                  autoFocus
                  required
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    setModal(null)
                  }
                >
                  {text.cancel}
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  {text.save}
                </button>
              </div>

            </form>
          </div>
        )}

    </main>
  );
}