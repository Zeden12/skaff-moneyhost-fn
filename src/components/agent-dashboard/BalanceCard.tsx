import React from "react";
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
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 8,
        }}
      >
        {/* Current Balance */}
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
            }}
          >
            Balance
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {formatCurrency(balanceData.currentBalance)}
          </div>
        </div>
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
            {formatCurrency(balanceData.totalDeposits)}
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
            {formatCurrency(balanceData.totalWithdrawals)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
