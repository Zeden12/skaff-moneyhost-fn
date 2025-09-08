import { useState, useEffect } from "react";
import StatCard from "../admin-dashboard/StatCard";
import type { StatCardProps } from "../admin-dashboard/StatCard";
import { getDashboardStats } from "../../api/wallet";
import { useQuery } from "@tanstack/react-query";

export interface StatCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  chartColor: string;
}

const DashboardStatCards = ({
  compact = false,
  gap = 8,
  padding = 8,
  fontSize = 14,
}) => {
  const [statCards, setStatCards] = useState<StatCardProps[]>([]);
  const { data: dashboardData } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: getDashboardStats,
  });
  const formatCurrency = (amount: number) => `${amount.toLocaleString()} RWF`;
  useEffect(() => {
    if (dashboardData?.success && dashboardData.data) {
      const { walletBalance, interestEarned, totalSharesOwned } =
        dashboardData.data;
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
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 pb-2">
      {statCards.map((card, i) => (
        <div key={i} className="w-full min-w-[140px] max-w-xs">
          <StatCard
            {...card}
            compact={compact}
            gap={gap}
            padding={padding}
            fontSize={fontSize}
          />
        </div>
      ))}
    </div>
  );
};

export default DashboardStatCards;
