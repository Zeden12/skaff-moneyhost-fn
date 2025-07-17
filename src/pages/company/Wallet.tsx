import React, { useState, useMemo } from "react";
import StatCard from "../../components/company-common/StatCard";
import CompanyLayout from "../../layouts/CompanyLayout";
import dayjs from "dayjs";
import TransactionHistoryTable, {
  Transaction,
  TransactionFilters,
} from "../../components/company-wallet/TransactionHistoryTable";
import DepositFundsForm from "../../components/company-wallet/DepositFundsForm";
import WithdrawFundsForm from "../../components/company-wallet/WithdrawFundsForm";

const mockBalances = {
  available: 1200000,
  savings: 350000,
  deposits: 5000000,
  withdrawals: 1200000,
  updatedAt: "2024-06-20T14:30:00Z",
};

const mockAgents = [
  { id: "a1", name: "Agent Alpha" },
  { id: "a2", name: "Agent Beta" },
  { id: "a3", name: "Agent Gamma" },
];

const mockTransactions: Transaction[] = [
  {
    id: "t1",
    date: "2024-06-20T13:00:00Z",
    type: "Deposit",
    amount: 500000,
    status: "Completed",
    via: "Agent Alpha",
    notes: "Initial deposit",
  },
  {
    id: "t2",
    date: "2024-06-19T10:30:00Z",
    type: "Withdrawal",
    amount: 200000,
    status: "Completed",
    via: "Agent Beta",
    notes: "Payout to agent",
  },
  {
    id: "t3",
    date: "2024-06-18T09:00:00Z",
    type: "Interest Payout",
    amount: 15000,
    status: "Completed",
    via: "System",
    notes: "Monthly interest",
  },
  {
    id: "t4",
    date: "2024-06-17T15:45:00Z",
    type: "Transfer",
    amount: 100000,
    status: "Pending",
    via: "Admin",
    notes: "Transfer to savings",
  },
  {
    id: "t5",
    date: "2024-06-16T11:20:00Z",
    type: "Deposit",
    amount: 300000,
    status: "Failed",
    via: "Agent Gamma",
    notes: "Deposit failed",
  },
];

const typeOptions = [
  "Deposit",
  "Withdrawal",
  "Transfer",
  "Interest Payout",
];
const statusOptions = ["Completed", "Pending", "Failed"];

const TABS = [
  { key: "history", label: "Transaction History" },
  { key: "deposit", label: "Deposit Funds" },
  { key: "withdraw", label: "Withdraw Funds" },
];

const Wallet: React.FC = () => {
  const [tab, setTab] = useState("history");
  // Transaction filters
  const [filters, setFilters] = useState<TransactionFilters>({
    dateRange: { start: "", end: "" },
    type: "",
    status: "",
  });
  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter((tx) => {
      const afterStart =
        !filters.dateRange.start ||
        dayjs(tx.date).isSameOrAfter(dayjs(filters.dateRange.start), "day");
      const beforeEnd =
        !filters.dateRange.end ||
        dayjs(tx.date).isSameOrBefore(dayjs(filters.dateRange.end), "day");
      const typeMatch = !filters.type || tx.type === filters.type;
      const statusMatch = !filters.status || tx.status === filters.status;
      return afterStart && beforeEnd && typeMatch && statusMatch;
    });
  }, [filters]);

  // Deposit/Withdraw handlers
  const handleDeposit = (agentId: string, amount: number, otp: string) => {
    alert(
      `Deposit submitted!\nAgent: ${agentId}\nAmount: ${amount}\nOTP: ${otp}`
    );
    // Here you would trigger API call and update state
  };
  const handleWithdraw = (
    agentId: string,
    amount: number,
    source: string,
    otp: string
  ) => {
    alert(
      `Withdraw submitted!\nAgent: ${agentId}\nAmount: ${amount}\nSource: ${source}\nOTP: ${otp}`
    );
    // Here you would trigger API call and update state
  };

  return (
    <CompanyLayout>
      <div style={{ padding: 16, background: "#181c2f", minHeight: "100vh" }}>
        <h1
          style={{
            color: "#fff",
            fontSize: 20,
            fontWeight: 700,
            marginBottom: 18,
          }}
        >
          Company Wallet
        </h1>
        {/* Stat Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
            marginBottom: 24,
          }}
        >
          <StatCard
            title="Available Balance"
            value={`RWF ${mockBalances.available.toLocaleString()}`}
            description={`Updated: ${dayjs(mockBalances.updatedAt).format(
              "YYYY-MM-DD HH:mm"
            )}`}
            icon="💼"
          />
          <StatCard
            title="Savings Account"
            value={`RWF ${mockBalances.savings.toLocaleString()}`}
            description={`Updated: ${dayjs(mockBalances.updatedAt).format(
              "YYYY-MM-DD HH:mm"
            )}`}
            icon="🏦"
          />
          <StatCard
            title="Total Deposits"
            value={`RWF ${mockBalances.deposits.toLocaleString()}`}
            description={`Updated: ${dayjs(mockBalances.updatedAt).format(
              "YYYY-MM-DD HH:mm"
            )}`}
            icon="📈"
          />
          <StatCard
            title="Total Withdrawals"
            value={`RWF ${mockBalances.withdrawals.toLocaleString()}`}
            description={`Updated: ${dayjs(mockBalances.updatedAt).format(
              "YYYY-MM-DD HH:mm"
            )}`}
            icon="📉"
          />
        </div>
        {/* Tab Switch Buttons */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: "8px 24px",
                borderRadius: 8,
                border: "none",
                background: tab === t.key ? "#2563eb" : "#23263a",
                color: "#fff",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                boxShadow: tab === t.key ? "0 2px 8px #2563eb33" : undefined,
                transition: "background 0.2s",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        {/* Section Content */}
        <div
          style={{
            background: "#23263a",
            borderRadius: 14,
            padding: 24,
            minHeight: 320,
          }}
        >
          {tab === "history" && (
            <TransactionHistoryTable
              transactions={filteredTransactions}
              filters={filters}
              onFilterChange={setFilters}
              typeOptions={typeOptions}
              statusOptions={statusOptions}
            />
          )}
          {tab === "deposit" && (
            <DepositFundsForm agents={mockAgents} onSubmit={handleDeposit} />
          )}
          {tab === "withdraw" && (
            <WithdrawFundsForm agents={mockAgents} onSubmit={handleWithdraw} />
          )}
        </div>
      </div>
    </CompanyLayout>
  );
};

export default Wallet;
