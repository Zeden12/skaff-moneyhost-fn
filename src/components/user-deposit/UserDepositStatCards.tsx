import React from "react";
import StatCard from "../admin-dashboard/StatCard";

const UserDepositStatCards: React.FC = () => {
  // Mock data for demonstration
  const stats = [
    {
      title: "Total Deposited",
      value: "3,000,000 RWF",
      change: "+8% this month",
      isPositive: true,
      chartColor: "#60a5fa",
    },
    {
      title: "Last Deposit",
      value: "500,000 RWF",
      change: "2024-06-02",
      isPositive: true,
      chartColor: "#fbbf24",
    },
    {
      title: "Deposits This Month",
      value: "900,000 RWF",
      change: "+12%",
      isPositive: true,
      chartColor: "#4ade80",
    },
  ];

  const isMobile =
    typeof window !== "undefined" ? window.innerWidth <= 600 : false;
  return (
    <div style={{ display: "flex", gap: isMobile ? 8 : 18, flexWrap: "wrap" }}>
      {stats.map((stat, idx) => (
        <div
          key={idx}
          style={{
            flex: 1,
            minWidth: isMobile ? 120 : 180,
            maxWidth: isMobile ? 160 : 220,
          }}
        >
          <StatCard {...stat} />
        </div>
      ))}
    </div>
  );
};

export default UserDepositStatCards;
