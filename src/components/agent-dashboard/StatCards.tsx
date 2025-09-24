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
  cardClassName = "w-full max-w-[8.5rem] mx-auto lg:w-36 xl:w-40",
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
    <div className="grid grid-cols-3 gap-4 lg:gap-6 w-full">
      {statCards.map((card, i) => (
        <div key={i} className={cardClassName}>
          <StatCard {...card} />
        </div>
      ))}
    </div>
  );
};

export default StatCards;
