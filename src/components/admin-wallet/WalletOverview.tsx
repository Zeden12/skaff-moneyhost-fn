import React from "react";
import { MoreHorizontal } from "lucide-react";

interface WalletOverviewProps {
  totalSystemBalance: number;
  pendingTransactionsCount: number;
  pendingTransactionsAmount: number;
  todayTransactionsCount: number;
  todayTransactionsAmount: number;
}

const WalletOverview: React.FC<WalletOverviewProps> = ({
  totalSystemBalance,
  pendingTransactionsCount,
  pendingTransactionsAmount,
  todayTransactionsCount,
  todayTransactionsAmount,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      title: "Total System Balance",
      value: "System Wallet",
      amount: formatCurrency(totalSystemBalance),
      description: "Total balance in the system",
      chartColor: "#3b82f6",
    },
    {
      title: "Pending Transactions",
      value: `${pendingTransactionsCount} transactions`,
      amount: formatCurrency(pendingTransactionsAmount),
      description: "Pending deposits & withdrawals",
      chartColor: "#f59e0b",
    },
    {
      title: "Today's Volume",
      value: `${todayTransactionsCount} transactions`,
      amount: formatCurrency(todayTransactionsAmount),
      description: "Transactions processed today",
      chartColor: "#10b981",
    },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 mb-4 w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white m-0">
          Admin Wallet Overview
        </h2>
        <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 flex flex-col items-center w-full md:w-auto">
          <span className="text-slate-400 text-xs font-medium">
            Total Balance
          </span>
          <div className="text-white text-xl font-bold mt-1">
            {formatCurrency(totalSystemBalance)}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-slate-700 rounded-lg p-4 border border-slate-600 flex flex-col justify-between h-full w-full min-w-0"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-slate-400 text-xs font-medium m-0">
                {card.title}
              </h3>
              <button
                className="text-slate-400 hover:text-white bg-transparent border-none outline-none p-0 m-0 cursor-pointer rounded transition-colors"
                type="button"
              >
                <MoreHorizontal style={{ width: 16, height: 16 }} />
              </button>
            </div>
            <div className="mb-3">
              <div className="text-xl font-bold text-white mb-1">
                {card.value}
              </div>
              <div className="text-lg font-semibold text-green-400 mb-1">
                {card.amount}
              </div>
              <div className="text-xs text-slate-400">
                {card.description}
              </div>
            </div>
            <div
              className="w-full h-1.5 rounded bg-opacity-30"
              style={{ background: card.chartColor }}
            >
              <div
                className="h-1.5 rounded w-3/5 bg-opacity-80"
                style={{ background: card.chartColor }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WalletOverview;
