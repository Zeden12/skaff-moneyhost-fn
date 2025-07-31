import React from "react";
import { Wallet, PiggyBank, TrendingUp, TrendingDown } from "lucide-react";

const mockWalletData = {
  availableBalance: 2500000,
  savingsBalance: 800000,
  totalDeposited: 5000000,
  totalWithdrawn: 1700000,
  lastUpdated: "2024-06-20T14:30:00Z",
};

const CompanyWalletOverview: React.FC = () => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const cards = [
    {
      title: "Available Balance",
      value: formatCurrency(mockWalletData.availableBalance),
      change: "+12.5%",
      isPositive: true,
      icon: Wallet,
      color: "#10b981",
      bgColor: "#10b98120",
    },
    {
      title: "Savings Balance",
      value: formatCurrency(mockWalletData.savingsBalance),
      change: "+8.2%",
      isPositive: true,
      icon: PiggyBank,
      color: "#f59e0b",
      bgColor: "#f59e0b20",
    },
    {
      title: "Total Deposited",
      value: formatCurrency(mockWalletData.totalDeposited),
      change: "+15.3%",
      isPositive: true,
      icon: TrendingUp,
      color: "#3b82f6",
      bgColor: "#3b82f620",
    },
    {
      title: "Total Withdrawn",
      value: formatCurrency(mockWalletData.totalWithdrawn),
      change: "+5.7%",
      isPositive: false,
      icon: TrendingDown,
      color: "#ef4444",
      bgColor: "#ef444420",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: 20,
            fontWeight: 600,
            margin: 0,
          }}
        >
          Wallet Overview
        </h2>
        <div
          style={{
            color: "#94a3b8",
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>Last updated:</span>
          <span style={{ color: "#60a5fa", fontWeight: 500 }}>
            {formatDate(mockWalletData.lastUpdated)}
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              background: "#23263a",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #334155",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background Accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: card.color,
              }}
            />

            {/* Content */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: card.bgColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `1px solid ${card.color}40`,
                }}
              >
                <card.icon size={24} color={card.color} />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: card.isPositive ? "#10b98120" : "#ef444420",
                  color: card.isPositive ? "#10b981" : "#ef4444",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {card.isPositive ? "↗" : "↘"}
                {card.change}
              </div>
            </div>

            <div>
              <h3
                style={{
                  color: "#94a3b8",
                  fontSize: 14,
                  fontWeight: 500,
                  margin: "0 0 8px 0",
                }}
              >
                {card.title}
              </h3>
              <div
                style={{
                  color: "#fff",
                  fontSize: 24,
                  fontWeight: 700,
                  margin: "0 0 4px 0",
                }}
              >
                {card.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyWalletOverview;
