import React from "react";
import StatCard from "../admin-dashboard/StatCard";

const AppealStatCards: React.FC = () => {
  // Mock data for demonstration
  const stats = [
    {
      title: "Total Appeals",
      value: "8",
      change: "+2 this month",
      isPositive: true,
      chartColor: "#60a5fa",
    },
    {
      title: "Pending Appeals",
      value: "3",
      change: "+1",
      isPositive: true,
      chartColor: "#fbbf24",
    },
    {
      title: "Resolved Appeals",
      value: "4",
      change: "+1",
      isPositive: true,
      chartColor: "#4ade80",
    },
    {
      title: "Rejected Appeals",
      value: "1",
      change: "0",
      isPositive: false,
      chartColor: "#f87171",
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

export default AppealStatCards; 