import React, { useState, useEffect } from "react";
import StatCard from "../admin-dashboard/StatCard";
import { getSharesStats } from "../../api/wallet";
import { useQuery } from "@tanstack/react-query";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

const StatCards: React.FC = () => {
  const [statCards, setStatCards] = useState<StatCardData[]>([]);

  const {
    data: sharesData,
  } = useQuery({
    queryKey: ["sharesStats"],
    queryFn: getSharesStats,
  });

  const formatCurrency = (amount: number) =>
    `${amount.toLocaleString()} RWF`;

  // Build cards when data arrives
  useEffect(() => {
    if (sharesData?.success && sharesData.data) {
      const { totalSharesOwned, totalInvested, interestEarned } = sharesData.data;
      setStatCards([
        {
          title: "Total Shares Owned",
          value: totalSharesOwned.toString(),
          change: "+2.5%",
          isPositive: true,
          chartColor: "#a78bfa",
        },
        {
          title: "Total Invested",
          value: formatCurrency(totalInvested),
          change: "+1.2%",
          isPositive: true,
          chartColor: "#2563eb",
        },
        {
          title: "Interest Earned",
          value: formatCurrency(interestEarned),
          change: "+0.8%",
          isPositive: true,
          chartColor: "#10b981",
        },
      ]);
    } else {
      // Default/loading state
      setStatCards([
        {
          title: "Total Shares Owned",
          value: "0",
          change: "",
          isPositive: true,
          chartColor: "#a78bfa",
        },
        {
          title: "Total Invested",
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
      ]);
    }
  }, [sharesData]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 24,
        marginBottom: 28,
      }}
    >
      {statCards.map((card, i) => (
        <StatCard key={i} {...card} />
      ))}
    </div>
  );
};

export default StatCards;
