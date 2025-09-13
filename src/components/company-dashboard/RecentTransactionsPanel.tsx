import React from "react";
import { MoreHorizontal, ArrowDownLeft, ArrowUpRight } from "lucide-react";

interface TransactionData {
  id: string;
  amount: number;
  type: string;
  direction: "incoming" | "outgoing";
  otherParty: {
    name: string;
    email: string;
  };
  description: string;
  status: string;
  date: string;
  reference: string;
}

interface RecentTransactionsPanelProps {
  title?: string;
  transactions: TransactionData[];
}

const RecentTransactionsPanel: React.FC<RecentTransactionsPanelProps> = ({
  title = "Recent Transactions",
  transactions,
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
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 w-full max-w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white text-lg font-semibold m-0">{title}</h3>
        <button
          className="text-slate-400 hover:text-white bg-transparent border-none outline-none p-0 m-0 cursor-pointer rounded transition-colors"
          type="button"
        >
          <MoreHorizontal style={{ width: 18, height: 18 }} />
        </button>
      </div>

      {transactions.length === 0 ? (
        <div className="text-slate-400 text-center py-5">
          No recent transactions
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-400 font-medium">
                  User
                </th>
                <th className="text-left py-3 text-slate-400 font-medium">
                  Type
                </th>
                <th className="text-right py-3 text-slate-400 font-medium">
                  Amount
                </th>
                <th className="text-left py-3 text-slate-400 font-medium">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction: TransactionData) => (
                <tr
                  key={transaction.id}
                  className="border-b border-slate-700 hover:bg-slate-700 transition-colors"
                >
                  <td className="py-3 text-slate-200 font-medium">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          transaction.direction === "incoming"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {transaction.direction === "incoming" ? (
                          <ArrowDownLeft size={16} color="#fff" />
                        ) : (
                          <ArrowUpRight size={16} color="#fff" />
                        )}
                      </div>
                      {transaction.otherParty?.name ?? "-"}
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 rounded-xl text-xs font-medium ${
                        transaction.type === "interest_payout"
                          ? "bg-yellow-100 text-yellow-600"
                          : transaction.type === "investment"
                          ? "bg-green-100 text-green-600"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {(transaction.type ?? "").replace(/_/g, " ")}
                    </span>
                  </td>
                  <td
                    className={`py-3 font-semibold text-right ${
                      transaction.direction === "incoming"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {transaction.direction === "incoming" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="py-3 text-slate-400">
                    {formatDate(transaction.date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {transactions.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
          <div className="text-slate-400 text-sm">
            Showing {transactions.length} recent transactions
          </div>
          <button
            className="text-blue-600 bg-transparent border-none text-sm font-medium px-2 py-1 rounded hover:bg-blue-900 transition-colors"
            type="button"
          >
            View All Transactions
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentTransactionsPanel;
