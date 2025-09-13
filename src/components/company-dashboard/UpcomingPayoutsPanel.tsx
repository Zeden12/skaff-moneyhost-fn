import React from "react";
import { MoreHorizontal } from "lucide-react";

interface PayoutData {
  investmentId: string;
  investor: {
    name: string;
    email: string;
    userId: string;
  };
  nextPayoutDate: string;
  interestAmount: number;
  principalAmount: number;
  sharesOwned: number;
  interestRate: number;
  investmentDuration: number;
  daysUntilPayout: number;
  investmentDate: string;
  lastPayoutDate?: string;
  roundInfo: {
    title: string;
    sharePrice: number;
  };
  globalPeriod: {
    title: string;
  };
}

interface UpcomingPayoutsPanelProps {
  title?: string;
  payouts: PayoutData[];
}

const UpcomingPayoutsPanel: React.FC<UpcomingPayoutsPanelProps> = ({
  title = "Upcoming Interest Payouts",
  payouts,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 w-full max-w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white text-base font-semibold m-0">{title}</h3>
        <button
          className="text-slate-400 hover:text-white bg-transparent border-none outline-none p-0 m-0 cursor-pointer rounded transition-colors"
          type="button"
        >
          <MoreHorizontal style={{ width: 18, height: 18 }} />
        </button>
      </div>

      {payouts.length === 0 ? (
        <div className="text-slate-400 text-center py-4">
          No upcoming payouts
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-400 font-medium">
                  Investor
                </th>
                <th className="text-left py-3 text-slate-400 font-medium">
                  Shares
                </th>
                <th className="text-left py-3 text-slate-400 font-medium">
                  Interest Rate
                </th>
                <th className="text-left py-3 text-slate-400 font-medium">
                  Next Payout
                </th>
                <th className="text-right py-3 text-slate-400 font-medium">
                  Amount Due
                </th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout: PayoutData) => (
                <tr
                  key={payout.investmentId}
                  className="border-b border-slate-700 hover:bg-slate-700 transition-colors"
                >
                  <td className="py-3 text-slate-200 font-medium">
                    {payout.investor.name}
                  </td>
                  <td className="py-3 text-slate-400">
                    {payout.sharesOwned.toLocaleString()}
                  </td>
                  <td className="py-3 text-green-500 font-semibold">
                    {payout.interestRate}%
                  </td>
                  <td className="py-3 text-slate-400">
                    {formatDate(payout.nextPayoutDate)}
                  </td>
                  <td className="py-3 text-yellow-500 font-semibold text-right">
                    {formatCurrency(payout.interestAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {payouts.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
          <div className="text-slate-400 text-sm">
            Showing {payouts.length} upcoming payouts
          </div>
          <button
            className="text-blue-600 bg-transparent border-none text-sm font-medium px-2 py-1 rounded hover:bg-blue-900 transition-colors"
            type="button"
          >
            View All Payouts
          </button>
        </div>
      )}
    </div>
  );
};

export default UpcomingPayoutsPanel;
