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
  cards?: StatCardData[];
}

const StatCards: React.FC<StatCardsProps> = ({ cards }) => {
  // Default user wallet overview cards showing zeros
  const defaultCards: StatCardData[] = [
    {
      title: "Available Balance",
      value: `0 RWF`,
      change: "",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Deposited",
      value: `0 RWF`,
      change: "",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Withdrawn",
      value: `0 RWF`,
      change: "",
      isPositive: false,
      chartColor: "#2563eb",
    },
  ];
  const statCardsToRender = cards && cards.length ? cards : defaultCards;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 w-full">
      {statCardsToRender.map((card, i) => (
        <StatCard key={i} {...card} />
      ))}
    </div>
  );
};

export default StatCards;
