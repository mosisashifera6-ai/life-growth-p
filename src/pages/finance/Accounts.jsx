import { useMemo, useState } from "react";
import "./Accounts.css";

const STORAGE_KEY = "lifeGrowth_finance_accounts";

const ACCOUNT_TYPES = [
  "Cash",
  "Bank",
  "Mobile Money",
  "Other",
];

function Accounts() {
  const [accounts, setAccounts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [type, setType] = useState("Cash");
  const [balance, setBalance] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  const saveAccounts = (newAccounts) => {
    setAccounts(newAccounts);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newAccounts)
    );
  };

  const resetForm = () => {
    setName("");
    setType("Cash");
    setBalance("");
    setEditingId(null);
  };

  const handleSubmit = () => {
    const cleanName = name.trim();
    const numericBalance = Number(balance);

    if (!cleanName || Number.isNaN(numericBalance)) {
      return;
    }

    if (editingId !== null) {
      const updated = accounts.map((account) =>
        account.id === editingId
          ? {
              ...account,
              name: cleanName,
              type,
              balance: numericBalance,
              updatedAt: new Date().toISOString(),
            }
          : account
      );

      saveAccounts(updated);
      resetForm();
      return;
    }

    const newAccount = {
      id: Date.now(),
      name: cleanName,
      type,
      balance: numericBalance,
      createdAt: new Date().toISOString(),
    };

    saveAccounts([newAccount, ...accounts]);
    resetForm();
  };

  const handleEdit = (account) => {
    setEditingId(account.id);
    setName(account.name);
    setType(account.type);
    setBalance(String(account.balance));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Delete this account?"
    );

    if (!confirmed) return;

    saveAccounts(
      accounts.filter(
        (account) => account.id !== id
      )
    );

    if (editingId === id) {
      resetForm();
    }
  };

  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const matchesSearch =
        account.name
          .toLowerCase()
          .includes(search.trim().toLowerCase());

      const matchesFilter =
        filter === "All" ||
        account.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [accounts, search, filter]);

  const totalBalance = accounts.reduce(
    (total, account) =>
      total + Number(account.balance || 0),
    0
  );

  const positiveAccounts = accounts.filter(
    (account) => Number(account.balance) > 0
  ).length;

  const formatMoney = (amount) => {
    return new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="page accounts-page">

      {/* HEADER */}

      <div className="page-header">
        <p className="eyebrow">FINANCE</p>

        <h1>Accounts</h1>

        <p className="dashboard-subtitle">
          Manage your cash, bank accounts, and digital money.
        </p>
      </div>


      {/* STATISTICS */}

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <span>Total Balance</span>

          <h2>
            {formatMoney(totalBalance)}
          </h2>

          <p>Across all accounts</p>
        </div>

        <div className="dashboard-card">
          <span>Accounts</span>

          <h2>
            {accounts.length}
          </h2>

          <p>Financial accounts</p>
        </div>

        <div className="dashboard-card">
          <span>Active Balance</span>

          <h2>
            {positiveAccounts}
          </h2>

          <p>Accounts with money</p>
        </div>

        <div className="dashboard-card">
          <span>Filtered</span>

          <h2>
            {filteredAccounts.length}
          </h2>

          <p>Accounts displayed</p>
        </div>

      </div>


      {/* ADD / EDIT */}

      <div className="dashboard-card large-card">

        <div className="section-header">
          <div>
            <p className="eyebrow">
              {editingId !== null
                ? "EDIT ACCOUNT"
                : "NEW ACCOUNT"}
            </p>

            <h2>
              {editingId !== null
                ? "Update account"
                : "Add an account"}
            </h2>
          </div>
        </div>


        <div className="account-form">

          <div className="form-group">
            <label>Account Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Example: CBE Bank"
            />
          </div>


          <div className="form-group">
            <label>Account Type</label>

            <select
              value={type}
              onChange={(event) =>
                setType(event.target.value)
              }
            >
              {ACCOUNT_TYPES.map((item) => (
                <option
                  value={item}
                  key={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>


          <div className="form-group">
            <label>Current Balance</label>

            <input
              type="number"
              value={balance}
              onChange={(event) =>
                setBalance(event.target.value)
              }
              placeholder="0.00"
              step="0.01"
            />
          </div>


          <div className="account-form-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleSubmit}
            >
              {editingId !== null
                ? "✓ Update Account"
                : "+ Add Account"}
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


      {/* ACCOUNT LIST */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>
            <p className="eyebrow">
              YOUR MONEY
            </p>

            <h2>My Accounts</h2>
          </div>

          <span>
            {filteredAccounts.length}
          </span>

        </div>


        {/* SEARCH */}

        <div className="account-tools">

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search accounts..."
          />

          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value)
            }
          >
            <option value="All">All</option>

            {ACCOUNT_TYPES.map((item) => (
              <option
                value={item}
                key={item}
              >
                {item}
              </option>
            ))}
          </select>

        </div>


        {/* EMPTY */}

        {filteredAccounts.length === 0 ? (

          <div className="empty-state">

            <h3>
              {accounts.length === 0
                ? "No accounts yet"
                : "No accounts found"}
            </h3>

            <p>
              {accounts.length === 0
                ? "Add your first financial account above."
                : "Try another search or filter."}
            </p>

          </div>

        ) : (

          <div className="accounts-list">

            {filteredAccounts.map((account) => {

              const accountBalance =
                Number(account.balance || 0);

              return (
                <div
                  className="account-item"
                  key={account.id}
                >

                  <div className="account-icon">
                    {account.type === "Cash"
                      ? "💵"
                      : account.type === "Bank"
                      ? "🏦"
                      : account.type === "Mobile Money"
                      ? "📱"
                      : "💳"}
                  </div>


                  <div className="account-info">

                    <h3>
                      {account.name}
                    </h3>

                    <div className="account-meta">
                      <span>
                        {account.type}
                      </span>
                    </div>

                  </div>


                  <div
                    className={`account-balance ${
                      accountBalance >= 0
                        ? "positive"
                        : "negative"
                    }`}
                  >
                    {formatMoney(accountBalance)}
                  </div>


                  <div className="account-actions">

                    <button
                      type="button"
                      className="edit-button"
                      onClick={() =>
                        handleEdit(account)
                      }
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        handleDelete(account.id)
                      }
                      aria-label="Delete account"
                    >
                      ×
                    </button>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>


      {/* SUMMARY */}

      <div className="dashboard-card">

        <p className="eyebrow">
          ACCOUNT SUMMARY
        </p>

        <h2>
          {accounts.length === 0
            ? "Start tracking your money."
            : totalBalance > 0
            ? "Your finances are being tracked."
            : totalBalance === 0
            ? "Your total balance is zero."
            : "Your accounts have a negative balance."}
        </h2>

        <p>
          {accounts.length}{" "}
          {accounts.length === 1
            ? "account"
            : "accounts"}{" "}
          with a total balance of{" "}
          {formatMoney(totalBalance)}.
        </p>

      </div>

    </div>
  );
}

export default Accounts;