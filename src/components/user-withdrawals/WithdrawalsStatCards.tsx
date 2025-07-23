import React from "react";
import StatCard from "../admin-dashboard/StatCard";

const WithdrawalsStatCards: React.FC = () => {
  // Mock data for demonstration
  const stats = [
    {
      title: "Total Withdrawn",
      value: "1,200,000 RWF",
      change: "+5% this month",
      isPositive: true,
      chartColor: "#60a5fa",
    },
    {
      title: "Pending Withdrawals",
      value: "200,000 RWF",
      change: "-2% this week",
      isPositive: false,
      chartColor: "#fbbf24",
    },
    {
      title: "Withdrawals This Month",
      value: "500,000 RWF",
      change: "+10%",
      isPositive: true,
      chartColor: "#4ade80",
    },
  ];

  return (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      {stats.map((stat, idx) => (
        <div key={idx} style={{ flex: 1, minWidth: 220 }}>
          <StatCard {...stat} />
        </div>
      ))}
    </div>
  );
};

export default WithdrawalsStatCards;
