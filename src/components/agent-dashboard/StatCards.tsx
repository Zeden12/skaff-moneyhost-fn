import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";

const statCards = [
  {
    title: "Agent Balance",
    value: "1,800,000 RWF",
    change: "+1.5%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Pending Withdrawals",
    value: "120,000 RWF",
    change: "-0.8%",
    isPositive: false,
    chartColor: "#fbbf24",
  },
  {
    title: "Served Withdrawals",
    value: "950,000 RWF",
    change: "+2.3%",
    isPositive: true,
    chartColor: "#4ade80",
  },
  {
    title: "Total Users Managed",
    value: "120",
    change: "+3",
    isPositive: true,
    chartColor: "#a78bfa",
  },
];

const StatCards: React.FC = () => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 16,
      marginBottom: 24,
    }}
  >
    {statCards.map((card, i) => (
      <StatCard key={i} {...card} />
    ))}
  </div>
);

export default StatCards;
