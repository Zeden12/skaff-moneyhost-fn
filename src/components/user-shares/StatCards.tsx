import React from "react";
import StatCard from "../admin-dashboard/StatCard";

const statCards = [
  {
    title: "Total Shares Owned",
    value: "350",
    change: "+2.5%",
    isPositive: true,
    chartColor: "#a78bfa",
  },
  {
    title: "Total Invested",
    value: "2,500,000 RWF",
    change: "+1.2%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Interest Earned",
    value: "120,000 RWF",
    change: "+0.8%",
    isPositive: true,
    chartColor: "#10b981",
  },
];

const StatCards: React.FC = () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 24,
      marginBottom: 28,
    }}
  >
    {statCards.map((card, i) => (
      <StatCard key={i} {...card} />
    ))}
  </div>
);

export default StatCards;
