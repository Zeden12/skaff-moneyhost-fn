import React, { useState } from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

type AgentBalanceData = {
  currentBalance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  todayDeposits: number;
  todayWithdrawals: number;
};

type Props = {
  balanceData: AgentBalanceData;
};

const BalanceCard: React.FC<Props> = ({ balanceData }) => {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  // Mock values for weekly and monthly (replace with real data as needed)
  const weeklyDeposits = 700000; // mock
  const weeklyWithdrawals = 500000; // mock
  const monthlyDeposits = 3000000; // mock
  const monthlyWithdrawals = 2100000; // mock

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  let deposits = balanceData.todayDeposits;
  let withdrawals = balanceData.todayWithdrawals;
  if (period === "weekly") {
    deposits = weeklyDeposits;
    withdrawals = weeklyWithdrawals;
  } else if (period === "monthly") {
    deposits = monthlyDeposits;
    withdrawals = monthlyWithdrawals;
  }

  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: 12,
        padding: 14,
        border: "1px solid #334155",
        marginBottom: 16,
        minWidth: 0,
        minHeight: 0,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          color: "#fff",
          fontSize: 16,
          fontWeight: 600,
          margin: 0,
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginBottom: 8,
        }}
      >
        <Wallet size={16} />
        My Balance
      </div>
      {/* Period Selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {["daily", "weekly", "monthly"].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p as "daily" | "weekly" | "monthly")}
            style={{
              padding: "6px 16px",
              borderRadius: 6,
              border: period === p ? "2px solid #7c3aed" : "1px solid #334155",
              background: period === p ? "#23263a" : "transparent",
              color: period === p ? "#fff" : "#94a3b8",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
        }}
      >
        {/* Total Deposits */}
        <div
          style={{
            background: "#23263a",
            borderRadius: 6,
            padding: 10,
            border: "1px solid #334155",
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#94a3b8",
              fontSize: 12,
              fontWeight: 500,
              marginBottom: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
            }}
          >
            <TrendingUp size={12} />
            Deposits
          </div>
          <div
            style={{
              color: "#10b981",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {formatCurrency(deposits)}
          </div>
        </div>
        {/* Total Withdrawals */}
        <div
          style={{
            background: "#23263a",
            borderRadius: 6,
            padding: 10,
            border: "1px solid #334155",
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#94a3b8",
              fontSize: 12,
              fontWeight: 500,
              marginBottom: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
            }}
          >
            <TrendingDown size={12} />
            Withdrawals
          </div>
          <div
            style={{
              color: "#ef4444",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {formatCurrency(withdrawals)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
