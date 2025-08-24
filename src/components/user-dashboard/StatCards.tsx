import React from "react";

import StatCard from "../../components/admin-dashboard/StatCard";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

interface StatCardsProps {
  walletBalance?: number;
  cards?: StatCardData[];
}

const StatCards: React.FC<StatCardsProps> = ({ walletBalance }) => {
  const balance = walletBalance ?? 0;
  const statCards: StatCardData[] = [
    {
      title: "Wallet Balance",
      value: `${balance.toLocaleString()} RWF`,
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

export default StatCards;
