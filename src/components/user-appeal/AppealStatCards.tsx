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
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full">
      {stats.map((stat, idx) => (
        <div key={idx} className="flex-1 min-w-[180px]">
          <StatCard {...stat} />
        </div>
      ))}
    </div>
  );
};

export default AppealStatCards;
