import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

const StatCards: React.FC<{ cards: StatCardData[] }> = ({ cards }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 16,
      marginBottom: 24,
    }}
  >
    {cards.map((card, i) => (
      <StatCard key={i} {...card} />
    ))}
  </div>
);

export default StatCards;
