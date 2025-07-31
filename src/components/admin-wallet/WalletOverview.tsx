import React from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  MoreHorizontal,
} from "lucide-react";

interface WalletOverviewProps {
  totalBalance: number;
  transferFees: number;
  withdrawalFees: number;
  interestReserved: number;
  otherIncome: number;
}

const WalletOverview: React.FC<WalletOverviewProps> = ({
  totalBalance,
  transferFees,
  withdrawalFees,
  interestReserved,
  otherIncome,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      title: "Transfer Fees",
      value: formatCurrency(transferFees),
      change: "+12.5%",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Withdrawal Fees",
      value: formatCurrency(withdrawalFees),
      change: "+8.2%",
      isPositive: true,
      chartColor: "#ef4444",
    },
    {
      title: "Interest Reserved",
      value: formatCurrency(interestReserved),
      change: "+15.7%",
      isPositive: true,
      chartColor: "#f59e0b",
    },
    {
      title: "Other Income",
      value: formatCurrency(otherIncome),
      change: "+5.3%",
      isPositive: true,
      chartColor: "#8b5cf6",
    },
  ];

  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginBottom: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h2
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: "#fff",
            margin: 0,
          }}
        >
          Admin Wallet Overview
        </h2>
        <div
          style={{
            background: "#0f172a",
            padding: "8px 16px",
            borderRadius: 8,
            border: "1px solid #334155",
          }}
        >
          <span style={{ color: "#94a3b8", fontSize: 14, fontWeight: 500 }}>
            Total Balance
          </span>
          <div
            style={{
              color: "#fff",
              fontSize: 24,
              fontWeight: 700,
              marginTop: 4,
            }}
          >
            {formatCurrency(totalBalance)}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 16,
        }}
      >
        {statCards.map((card, index) => (
          <div
            key={index}
            style={{
              background: "var(--surface-3, #1e293b)",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #334155",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              width: "100%",
              maxWidth: "100%",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <h3
                style={{
                  color: "#94a3b8",
                  fontSize: 14,
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                {card.title}
              </h3>
              <button
                style={{
                  color: "#94a3b8",
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: 0,
                  margin: 0,
                  cursor: "pointer",
                  borderRadius: 6,
                  transition: "color 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
              >
                <MoreHorizontal style={{ width: 18, height: 18 }} />
              </button>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: 4,
                }}
              >
                {card.value}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontSize: 14,
                  color: card.isPositive ? "#4ade80" : "#f87171",
                }}
              >
                <span style={{ marginRight: 4 }}>
                  {card.isPositive ? "\u2197" : "\u2198"}
                </span>
                {card.change}
              </div>
            </div>
            {/* Visual Accent Bar */}
            <div
              style={{
                width: "100%",
                height: 8,
                borderRadius: 8,
                background: card.chartColor,
                opacity: 0.3,
              }}
            >
              <div
                style={{
                  height: 8,
                  borderRadius: 8,
                  width: "60%",
                  background: card.chartColor,
                  opacity: 0.8,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WalletOverview;
