import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

const StatCards: React.FC<{ cards: StatCardData[] }> = ({ cards }) => {
  // If 4 or more cards, use 2 per row on mobile; if 2 cards, use 1 per row on mobile
  let gridCols = "grid-cols-1";
  if (cards.length === 3) {
    gridCols = "grid-cols-1 sm:grid-cols-3 lg:grid-cols-3";
  } else if (cards.length === 2) {
    gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2";
  } else if (cards.length >= 4) {
    gridCols = "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4";
  }
  return (
    <div className={`grid ${gridCols} gap-4 mb-6`}>
      {cards.map((card, i) => (
        <StatCard key={i} {...card} />
      ))}
    </div>
  );
};

export default StatCards;
