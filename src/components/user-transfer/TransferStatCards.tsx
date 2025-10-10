import React from "react";
import { useQuery } from "@tanstack/react-query";
import StatCard from "../admin-dashboard/StatCard";
import { getTransactionStats } from "../../api/transaction";
import { formatCurrency } from "../../utils/currency";
import { TransactionStats } from "../../types/transaction";

const TransferStatCards: React.FC = () => {
  const { data: response, isLoading, isError } = useQuery({
    queryKey: ["transaction-stats"],
    queryFn: getTransactionStats,
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const stats: TransactionStats | undefined = response?.data;

  // Show loading state
  if (isLoading) {
    const loadingStats = [
      {
        title: "Total Sent",
        value: "Loading...",
        change: "",
        isPositive: true,
        chartColor: "#60a5fa",
      },
      {
        title: "Total Received",
        value: "Loading...",
        change: "",
        isPositive: true,
        chartColor: "#4ade80",
      },
      {
        title: "Total Transactions",
        value: "Loading...",
        change: "",
        isPositive: true,
        chartColor: "#fbbf24",
      },
    ];

    return (
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {loadingStats.map((stat, idx) => (
          <div key={idx} style={{ flex: 1, minWidth: 220 }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>
    );
  }

  // Show error state
  if (isError || !stats) {
    const errorStats = [
      {
        title: "Total Sent",
        value: "Error loading data",
        change: "Please refresh",
        isPositive: false,
        chartColor: "#ef4444",
      },
      {
        title: "Total Received",
        value: "Error loading data",
        change: "Please refresh",
        isPositive: false,
        chartColor: "#ef4444",
      },
      {
        title: "Total Transactions",
        value: "Error loading data",
        change: "Please refresh",
        isPositive: false,
        chartColor: "#ef4444",
      },
    ];

    return (
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {errorStats.map((stat, idx) => (
          <div key={idx} style={{ flex: 1, minWidth: 220 }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>
    );
  }

  // Calculate success rate for additional insights
  const successRate = stats.totalTransactions > 0 
    ? ((stats.completedTransactions / stats.totalTransactions) * 100).toFixed(1)
    : "0";

  // Real data from API
  const realStats = [
    {
      title: "Total Sent",
      value: formatCurrency(stats.totalSent || 0),
      change: `${stats.totalTransactions || 0} transactions`,
      isPositive: true,
      chartColor: "#ef4444", // Red for outgoing money
    },
    {
      title: "Total Received",
      value: formatCurrency(stats.totalReceived || 0),
      change: `${stats.completedTransactions || 0} completed`,
      isPositive: true,
      chartColor: "#4ade80", // Green for incoming money
    },
    {
      title: "Success Rate",
      value: `${successRate}%`,
      change: `${stats.failedTransactions || 0} failed`,
      isPositive: parseFloat(successRate) >= 95, // Good if 95%+ success rate
      chartColor: "#60a5fa", // Blue for metrics
    },
  ];

  return (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      {realStats.map((stat, idx) => (
        <div key={idx} style={{ flex: 1, minWidth: 220 }}>
          <StatCard {...stat} />
        </div>
      ))}
    </div>
  );
};

export default TransferStatCards; 