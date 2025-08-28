import React from "react";
import StatCard from "../admin-dashboard/StatCard";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

const DashboardStatCards: React.FC = () => {
  const statCards: StatCardData[] = [
    {
      title: "Wallet Balance",
      value: "500,000 RWF",
      change: "+2.1%",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Interest Earned This Month",
      value: "25,000 RWF",
      change: "+15.2%",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Total Shares Owned",
      value: "150",
      change: "+5.7%",
      isPositive: true,
      chartColor: "#a78bfa",
    },
  ];

  return (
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
};

export default DashboardStatCards;
