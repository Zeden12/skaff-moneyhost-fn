import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";

const statCards = [
  {
    title: "Wallet Balance",
    value: "2,500,000 RWF",
    change: "+2.1%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Interest Earned",
    value: "120,000 RWF",
    change: "+1.2%",
    isPositive: true,
    chartColor: "#10b981",
  },
  {
    title: "Total Shares Owned",
    value: "350",
    change: "+0.5%",
    isPositive: true,
    chartColor: "#a78bfa",
  },
];

const StatCards: React.FC = () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: 24,
      marginBottom: 36,
    }}
  >
    {statCards.map((card, i) => (
      <StatCard key={i} {...card} />
    ))}
  </div>
);

export default StatCards;
