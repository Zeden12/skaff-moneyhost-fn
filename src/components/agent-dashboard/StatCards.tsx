import React from "react";
import StatCard from "../../components/admin-dashboard/StatCard";

interface StatCardsProps {
  totalDeposits: number;
  totalWithdrawals: number;
  usersServed: number;
  cardClassName?: string;
}

const StatCards: React.FC<StatCardsProps> = ({
  totalDeposits,
  totalWithdrawals,
  usersServed,
  cardClassName,
}) => {
  const statCards = [
    {
      title: "Total Deposits",
      value: `${totalDeposits.toLocaleString()} RWF`,
      change: "",
      isPositive: true,
      chartColor: "#2563eb",
    },
    {
      title: "Total Withdrawals",
      value: `${totalWithdrawals.toLocaleString()} RWF`,
      change: "",
      isPositive: false,
      chartColor: "#fbbf24",
    },
    {
      title: "Users Served",
      value: `${usersServed}`,
      change: "",
      isPositive: true,
      chartColor: "#a78bfa",
    },
  ];
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 w-full ${cardClassName || ''}`}>
      {statCards.map((card, i) => (
        <StatCard key={i} {...card} />
      ))}
    </div>
  );
};

export default StatCards;
