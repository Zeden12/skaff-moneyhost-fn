import React, { useState } from "react";

const buttonBase: React.CSSProperties = {
  borderRadius: 8,
  padding: "8px 24px",
  fontWeight: 600,
  fontSize: 15,
  border: "none",
  cursor: "pointer",
  transition: "background 0.2s",
};
import { Search, User, Building, X } from "lucide-react";

interface WalletTransaction {
  id: string;
  date: string;
  amount: number;
  type:
    | "transfer_fee"
    | "withdrawal_fee"
    | "interest_reserved"
    | "other_income";
  source: "user" | "company";
  status: "success" | "pending" | "failed";
  reference: string;
  description: string;
}

interface WalletActivityTableProps {
  transactions: WalletTransaction[];
}

// ...existing code...

const WalletActivityTable: React.FC<WalletActivityTableProps> = ({
  transactions,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [selectedTransaction, setSelectedTransaction] =
    useState<WalletTransaction | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTypeLabel = (type: string) => {
    const typeLabels = {
      transfer_fee: "Transfer Fee",
      withdrawal_fee: "Withdrawal Fee",
      interest_reserved: "Interest Reserved",
      other_income: "Other Income",
    };
    return typeLabels[type as keyof typeof typeLabels] || type;
  };

  const getStatusColor = (status: string) => {
    const statusColors = {
      success: "#10b981",
      pending: "#f59e0b",
      failed: "#ef4444",
    };
    return statusColors[status as keyof typeof statusColors] || "#94a3b8";
  };

  const getSourceIcon = (source: string) => {
    return source === "user" ? <User size={16} /> : <Building size={16} />;
  };

  const handleViewDetails = (transaction: WalletTransaction) => {
    setSelectedTransaction(transaction);
    setShowDetailsModal(true);
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedTransaction(null);
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      selectedType === "all" || transaction.type === selectedType;
    const matchesStatus =
      selectedStatus === "all" || transaction.status === selectedStatus;
    const matchesSource =
      selectedSource === "all" || transaction.source === selectedSource;

    return matchesSearch && matchesType && matchesStatus && matchesSource;
  });

  return (
    <>
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4 flex-wrap">
          <h2 className="text-xl font-semibold text-white m-0">
            Wallet Activity
          </h2>
          {/* Search and Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex items-center">
              <Search size={16} className="absolute left-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-white text-sm w-44 outline-none"
              />
            </div>
            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm outline-none"
            >
              <option value="all">All Types</option>
              <option value="transfer_fee">Transfer Fee</option>
              <option value="withdrawal_fee">Withdrawal Fee</option>
              <option value="interest_reserved">Interest Reserved</option>
              <option value="other_income">Other Income</option>
            </select>
            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm outline-none"
            >
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
            {/* Source Filter */}
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm outline-none"
            >
              <option value="all">All Sources</option>
              <option value="user">User</option>
              <option value="company">Company</option>
            </select>
          </div>
        </div>
        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-700">
                <th className="px-4 py-3 text-left text-slate-400 font-medium text-xs uppercase tracking-wide">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-slate-400 font-medium text-xs uppercase tracking-wide">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-slate-400 font-medium text-xs uppercase tracking-wide">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-slate-400 font-medium text-xs uppercase tracking-wide">
                  Source
                </th>
                <th className="px-4 py-3 text-left text-slate-400 font-medium text-xs uppercase tracking-wide">
                  Status
                </th>
                <th className="px-4 py-3 text-center text-slate-400 font-medium text-xs uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-slate-700 hover:bg-slate-900 transition-colors"
                >
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-4 py-3 text-white font-semibold">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {getTypeLabel(transaction.type)}
                  </td>
                  <td className="px-4 py-3 text-slate-300 flex items-center gap-1">
                    {getSourceIcon(transaction.source)}
                    {transaction.source.charAt(0).toUpperCase() +
                      transaction.source.slice(1)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium capitalize`}
                      style={{
                        background: `${getStatusColor(transaction.status)}20`,
                        color: getStatusColor(transaction.status),
                      }}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      className="rounded px-3 py-1 text-xs font-semibold flex items-center gap-1 cursor-pointer bg-blue-600 text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "none" }}
                      onClick={() => handleViewDetails(transaction)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredTransactions.length === 0 && (
          <div className="text-center py-10 text-slate-400">
            No transactions found matching your filters.
          </div>
        )}
      </div>

      {/* Transaction Details Modal */}
      {showDetailsModal && selectedTransaction && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={closeDetailsModal}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #334155",
              maxWidth: 500,
              width: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#fff",
                  margin: 0,
                }}
              >
                Transaction Details
              </h3>
              <button
                onClick={closeDetailsModal}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                  padding: 4,
                  borderRadius: 4,
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Transaction ID
                </label>
                <div style={{ color: "#fff", fontSize: 14, marginTop: 4 }}>
                  {selectedTransaction.id}
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Reference
                </label>
                <div
                  style={{
                    color: "#fff",
                    fontSize: 14,
                    marginTop: 4,
                    fontFamily: "monospace",
                  }}
                >
                  {selectedTransaction.reference}
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Amount
                </label>
                <div
                  style={{
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                    marginTop: 4,
                  }}
                >
                  {formatCurrency(selectedTransaction.amount)}
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Type
                </label>
                <div style={{ color: "#cbd5e1", fontSize: 14, marginTop: 4 }}>
                  {getTypeLabel(selectedTransaction.type)}
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Source
                </label>
                <div
                  style={{
                    color: "#cbd5e1",
                    fontSize: 14,
                    marginTop: 4,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {getSourceIcon(selectedTransaction.source)}
                  {selectedTransaction.source.charAt(0).toUpperCase() +
                    selectedTransaction.source.slice(1)}
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Status
                </label>
                <div style={{ marginTop: 4 }}>
                  <span
                    style={{
                      background: `${getStatusColor(
                        selectedTransaction.status
                      )}20`,
                      color: getStatusColor(selectedTransaction.status),
                      padding: "4px 8px",
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 500,
                      textTransform: "capitalize",
                    }}
                  >
                    {selectedTransaction.status}
                  </span>
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Date & Time
                </label>
                <div style={{ color: "#cbd5e1", fontSize: 14, marginTop: 4 }}>
                  {formatDate(selectedTransaction.date)}
                </div>
              </div>

              <div>
                <label
                  style={{ color: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                >
                  Description
                </label>
                <div
                  style={{
                    color: "#cbd5e1",
                    fontSize: 14,
                    marginTop: 4,
                    lineHeight: 1.5,
                  }}
                >
                  {selectedTransaction.description}
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 24,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={closeDetailsModal}
                style={{
                  ...buttonBase,
                  background: "#334155",
                  color: "#fff",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WalletActivityTable;
