import React, { useState, useEffect } from "react";
import StatCard from "../admin-dashboard/StatCard";
import { getDashboardStats } from "../../api/wallet";
import { useQuery } from "@tanstack/react-query";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

const DashboardStatCards: React.FC = () => {
  const [statCards, setStatCards] = useState<StatCardData[]>([]);

  const {
    data: dashboardData,
  } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: getDashboardStats,
  });

  const formatCurrency = (amount: number) =>
    `${amount.toLocaleString()} RWF`;

  // Build cards when data arrives
  useEffect(() => {
    if (dashboardData?.success && dashboardData.data) {
      const { walletBalance, interestEarned, totalSharesOwned } = dashboardData.data;
      setStatCards([
        {
          title: "Wallet Balance",
          value: formatCurrency(walletBalance),
          change: "+2.1%",
          isPositive: true,
          chartColor: "#2563eb",
        },
        {
          title: "Interest Earned",
          value: formatCurrency(interestEarned),
          change: "+15.2%",
          isPositive: true,
          chartColor: "#10b981",
        },
        {
          title: "Total Shares Owned",
          value: totalSharesOwned.toString(),
          change: "+5.7%",
          isPositive: true,
          chartColor: "#a78bfa",
        },
      ]);
    } else {
      // Default/loading state
      setStatCards([
        {
          title: "Wallet Balance",
          value: "0 RWF",
          change: "",
          isPositive: true,
          chartColor: "#2563eb",
        },
        {
          title: "Interest Earned",
          value: "0 RWF",
          change: "",
          isPositive: true,
          chartColor: "#10b981",
        },
        {
          title: "Total Shares Owned",
          value: "0",
          change: "",
          isPositive: true,
          chartColor: "#a78bfa",
        },
      ]);
    }
  }, [dashboardData]);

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
