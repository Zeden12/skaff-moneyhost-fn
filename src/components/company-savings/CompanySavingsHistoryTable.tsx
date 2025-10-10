import React, { useState, useEffect } from "react";
import { Calendar, Clock, CheckCircle, XCircle, TrendingUp, TrendingDown } from "lucide-react";
import { getRecentSavingsTransactions, SavingsTransaction } from "../../api/company/savings";
import { showWarningToast } from "../../utils/errorHandler";

const CompanySavingsHistoryTable: React.FC = () => {
  const [transactions, setTransactions] = useState<SavingsTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Try to load real data from API
      const data = await getRecentSavingsTransactions();
      setTransactions(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load savings transactions', error);
      
      // Fallback to mock data if API fails
      const mockTransactions: SavingsTransaction[] = [
        {
          id: "1",
          type: "deposit",
          amount: 50000,
          description: "Monthly savings allocation",
          status: "completed",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
        {
          id: "2",
          type: "withdrawal",
          amount: 25000,
          description: "Equipment purchase",
          status: "pending",
          createdAt: "2024-01-14T14:30:00Z",
          updatedAt: "2024-01-14T14:30:00Z",
        },
        {
          id: "3",
          type: "deposit",
          amount: 75000,
          description: "Quarterly bonus savings",
          status: "completed",
          createdAt: "2024-01-10T09:15:00Z",
          updatedAt: "2024-01-10T09:15:00Z",
        },
        {
          id: "4",
          type: "withdrawal",
          amount: 15000,
          description: "Office maintenance",
          status: "failed",
          createdAt: "2024-01-08T16:45:00Z",
          updatedAt: "2024-01-08T16:45:00Z",
        },
        {
          id: "5",
          type: "deposit",
          amount: 100000,
          description: "End of year bonus allocation",
          status: "completed",
          createdAt: "2024-01-05T11:20:00Z",
          updatedAt: "2024-01-05T11:20:00Z",
        },
      ];
      
      setTransactions(mockTransactions);
      showWarningToast("Unable to connect to server. Please check your connection and try again.");
      setError("Connection failed - please refresh to try again");
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-green-400" />;
      case "pending":
        return <Clock size={16} className="text-yellow-400" />;
      case "failed":
        return <XCircle size={16} className="text-red-400" />;
      default:
        return <Clock size={16} className="text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case "completed":
        return `${baseClasses} bg-green-100 text-green-800 border border-green-200`;
      case "pending":
        return `${baseClasses} bg-yellow-100 text-yellow-800 border border-yellow-200`;
      case "failed":
        return `${baseClasses} bg-red-100 text-red-800 border border-red-200`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 border border-gray-200`;
    }
  };

  const getTypeIcon = (type: string) => {
    return type === "deposit" ? (
      <TrendingUp size={16} className="text-green-400" />
    ) : (
      <TrendingDown size={16} className="text-red-400" />
    );
  };

  const getTypeBadge = (type: string) => {
    const baseClasses = "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium";
    return type === "deposit"
      ? `${baseClasses} bg-green-900 text-green-300 border border-green-700`
      : `${baseClasses} bg-red-900 text-red-300 border border-red-700`;
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-400">Loading transactions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <XCircle size={48} className="text-red-500 mx-auto mb-4" />
        <p className="text-red-400 text-lg mb-2">Failed to load transactions</p>
        <p className="text-slate-500 text-sm">{error}</p>
        <button
          onClick={loadTransactions}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar size={48} className="text-slate-500 mx-auto mb-4" />
        <p className="text-slate-400 text-lg mb-2">No transactions yet</p>
        <p className="text-slate-500 text-sm">Your savings transactions will appear here</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-600">
            <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Type</th>
            <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Amount</th>
            <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Description</th>
            <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Status</th>
            <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <tr 
              key={transaction.id || transaction._id} 
              className={`
                border-b border-slate-700 hover:bg-slate-700/50 transition-colors duration-200
                ${index % 2 === 0 ? 'bg-slate-800/30' : 'bg-transparent'}
              `}
            >
              <td className="py-4 px-2">
                <div className={getTypeBadge(transaction.type || 'deposit')}>
                  {getTypeIcon(transaction.type || 'deposit')}
                  <span className="capitalize">{transaction.type || 'deposit'}</span>
                </div>
              </td>
              <td className="py-4 px-2">
                <span className="text-white font-medium">
                  {formatCurrency(transaction.amount)}
                </span>
              </td>
              <td className="py-4 px-2">
                <span className="text-slate-300 text-sm">
                  {transaction.description}
                </span>
              </td>
              <td className="py-4 px-2">
                <div className={getStatusBadge(transaction.status || 'completed')}>
                  {getStatusIcon(transaction.status || 'completed')}
                  <span className="capitalize">{transaction.status || 'completed'}</span>
                </div>
              </td>
              <td className="py-4 px-2">
                <span className="text-slate-400 text-sm">
                  {new Date(transaction.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompanySavingsHistoryTable;