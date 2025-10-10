import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, Calendar, DollarSign } from 'lucide-react';
import { getPendingWithdrawals, WithdrawalRequest } from '../../api/company/savings';
import { showErrorToast } from '../../utils/errorHandler';

interface PendingWithdrawalsTableProps {
  refreshTrigger?: number;
}

const PendingWithdrawalsTable: React.FC<PendingWithdrawalsTableProps> = ({ refreshTrigger }) => {
  const [pendingRequests, setPendingRequests] = useState<WithdrawalRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPendingWithdrawals();
  }, [refreshTrigger]);

  const loadPendingWithdrawals = async () => {
    try {
      setLoading(true);
      setError(null);
      const requests = await getPendingWithdrawals();
      setPendingRequests(requests);
    } catch (error) {
      console.error('Failed to load pending withdrawals:', error);
      setError('Failed to load pending withdrawal requests');
      showErrorToast('Failed to load pending withdrawal requests');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-RW', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-400" />;
      case 'admin_approved':
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-400" />;
      default:
        return <Clock className="h-4 w-4 text-slate-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium";
    
    switch (status) {
      case 'pending':
        return `${baseClasses} bg-yellow-900 text-yellow-300 border border-yellow-700`;
      case 'admin_approved':
        return `${baseClasses} bg-blue-900 text-blue-300 border border-blue-700`;
      case 'completed':
        return `${baseClasses} bg-green-900 text-green-300 border border-green-700`;
      case 'rejected':
        return `${baseClasses} bg-red-900 text-red-300 border border-red-700`;
      default:
        return `${baseClasses} bg-slate-700 text-slate-300 border border-slate-600`;
    }
  };

  const formatStatus = (status: string) => {
    switch (status) {
      case 'admin_approved':
        return 'Admin Approved';
      case 'pending':
        return 'Pending Review';
      case 'completed':
        return 'Completed';
      case 'rejected':
        return 'Rejected';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-yellow-400" />
          <h3 className="text-lg font-semibold text-white">Pending Withdrawal Requests</h3>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-slate-600 rounded w-full mb-2"></div>
              <div className="h-4 bg-slate-600 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-yellow-400" />
          <h3 className="text-lg font-semibold text-white">Pending Withdrawal Requests</h3>
        </div>
        <div className="text-center py-8">
          <XCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <p className="text-slate-400">{error}</p>
          <button
            onClick={loadPendingWithdrawals}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-yellow-400" />
          <h3 className="text-lg font-semibold text-white">Pending Withdrawal Requests</h3>
          {pendingRequests.length > 0 && (
            <span className="bg-yellow-900 text-yellow-300 text-xs font-medium px-2.5 py-0.5 rounded-full border border-yellow-700">
              {pendingRequests.length}
            </span>
          )}
        </div>
        <button
          onClick={loadPendingWithdrawals}
          className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
        >
          Refresh
        </button>
      </div>

      {pendingRequests.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
          <p className="text-slate-300 font-medium">No pending withdrawal requests</p>
          <p className="text-slate-500 text-sm">All withdrawal requests have been processed</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-600">
                <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Amount</th>
                <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Description</th>
                <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Status</th>
                <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Requested</th>
                <th className="text-left py-3 px-2 text-slate-300 font-medium text-sm">Reference</th>
              </tr>
            </thead>
            <tbody>
              {pendingRequests.map((request, index) => (
                <tr 
                  key={request._id || request.id} 
                  className={`
                    border-b border-slate-700 hover:bg-slate-700/50 transition-colors duration-200
                    ${index % 2 === 0 ? 'bg-slate-800/30' : 'bg-transparent'}
                  `}
                >
                  <td className="py-4 px-2">
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-green-400 mr-2" />
                      <span className="text-white font-medium">
                        {formatCurrency(request.amount)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="text-slate-300 text-sm max-w-xs truncate" title={request.description || 'No description'}>
                      {request.description || 'No description provided'}
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className={getStatusBadge(request.status)}>
                      {getStatusIcon(request.status)}
                      <span className="capitalize">{formatStatus(request.status)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex items-center text-sm text-slate-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(request.createdAt)}
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="text-sm text-slate-400 font-mono">
                      {request._id?.slice(-8) || 'N/A'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PendingWithdrawalsTable;