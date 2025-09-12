import React from "react";
import { MoreHorizontal } from "lucide-react";

interface WalletOverviewProps {
  totalBalance: number;
  transferFees: number;
  withdrawalFees: number;
  interestReserved: number;
  otherIncome: number;
}

const WalletOverview: React.FC<WalletOverviewProps> = ({
  totalBalance,
  transferFees,
  withdrawalFees,
  interestReserved,
  otherIncome,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      title: "Transfer Fees",
      value: formatCurrency(transferFees),
      change: "+12.5%",
      isPositive: true,
      chartColor: "#10b981",
    },
    {
      title: "Withdrawal Fees",
      value: formatCurrency(withdrawalFees),
      change: "+8.2%",
      isPositive: true,
      chartColor: "#ef4444",
    },
    {
      title: "Interest Reserved",
      value: formatCurrency(interestReserved),
      change: "+15.7%",
      isPositive: true,
      chartColor: "#f59e0b",
    },
    {
      title: "Other Income",
      value: formatCurrency(otherIncome),
      change: "+5.3%",
      isPositive: true,
      chartColor: "#8b5cf6",
    },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 mb-4">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
        <h2 className="text-lg font-semibold text-white m-0">
          Admin Wallet Overview
        </h2>
        <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 flex flex-col items-center">
          <span className="text-slate-400 text-xs font-medium">
            Total Balance
          </span>
          <div className="text-white text-lg font-bold mt-0.5">
            {formatCurrency(totalBalance)}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-lg p-4 border border-slate-700 flex flex-col justify-between h-full w-full max-w-full box-border"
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
              <div
                className={`flex items-center text-xs ${
                  card.isPositive ? "text-green-400" : "text-red-400"
                }`}
              >
                <span className="mr-1">
                  {card.isPositive ? "\u2197" : "\u2198"}
                </span>
                {card.change}
              </div>
            </div>
            {/* Visual Accent Bar */}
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
