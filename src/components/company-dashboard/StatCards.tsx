import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";

const statCards = [
  {
    title: "Wallet Balance",
    value: "5,200,000 RWF",
    change: "+3.2%",
    isPositive: true,
    chartColor: "#2563eb",
  },
  {
    title: "Total Shares Issued",
    value: "1,200",
    change: "+2.1%",
    isPositive: true,
    chartColor: "#a78bfa",
  },
  {
    title: "Pending Payouts",
    value: "400,000 RWF",
    change: "-1.5%",
    isPositive: false,
    chartColor: "#fbbf24",
  },
  {
    title: "Total Investors",
    value: "350",
    change: "+0.8%",
    isPositive: true,
    chartColor: "#10b981",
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
