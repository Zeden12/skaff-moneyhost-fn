import React from "react";
import StatCard from "../admin-dashboard/StatCard";

const TransferStatCards: React.FC = () => {
  // Mock data for demonstration
  const stats = [
    {
      title: "Total Transferred",
      value: "2,500,000 RWF",
      change: "+8% this month",
      isPositive: true,
      chartColor: "#60a5fa",
    },
    {
      title: "Transfers This Month",
      value: "1,000,000 RWF",
      change: "+12%",
      isPositive: true,
      chartColor: "#4ade80",
    },
    {
      title: "Pending Transfers",
      value: "0 RWF",
      change: "0%",
      isPositive: true,
      chartColor: "#fbbf24",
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

export default TransferStatCards; 