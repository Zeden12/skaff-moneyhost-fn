import React, { useState } from "react";
import { Search, Filter, Calendar, User, Building, Eye, X } from "lucide-react";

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

// Base button styles
const buttonBase = {
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  transition: "background 0.2s",
  marginRight: 8,
};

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
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <h2
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#fff",
              margin: 0,
            }}
          >
            Wallet Activity
          </h2>

          {/* Search and Filters */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {/* Search */}
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: 12,
                  color: "#94a3b8",
                }}
              />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: 8,
                  padding: "8px 12px 8px 36px",
                  color: "#fff",
                  fontSize: 14,
                  width: 200,
                  outline: "none",
                }}
              />
            </div>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              style={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: 8,
                padding: "8px 12px",
                color: "#fff",
                fontSize: 14,
                outline: "none",
              }}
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
              style={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: 8,
                padding: "8px 12px",
                color: "#fff",
                fontSize: 14,
                outline: "none",
              }}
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
              style={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: 8,
                padding: "8px 12px",
                color: "#fff",
                fontSize: 14,
                outline: "none",
              }}
            >
              <option value="all">All Sources</option>
              <option value="user">User</option>
              <option value="company">Company</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div
          style={{
            overflowX: "auto",
            borderRadius: 8,
            border: "1px solid #334155",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#0f172a",
                  borderBottom: "1px solid #334155",
                }}
              >
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Date
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Amount
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Type
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Source
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Status
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "center",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  style={{
                    borderBottom: "1px solid #334155",
                    transition: "background 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "#0f172a";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <td
                    style={{
                      padding: "12px 16px",
                      color: "#94a3b8",
                      fontSize: 13,
                    }}
                  >
                    {formatDate(transaction.date)}
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                      color: "#fff",
                      fontWeight: 600,
                    }}
                  >
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                      color: "#cbd5e1",
                    }}
                  >
                    {getTypeLabel(transaction.type)}
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                      color: "#cbd5e1",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {getSourceIcon(transaction.source)}
                    {transaction.source.charAt(0).toUpperCase() +
                      transaction.source.slice(1)}
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                    }}
                  >
                    <span
                      style={{
                        background: `${getStatusColor(transaction.status)}20`,
                        color: getStatusColor(transaction.status),
                        padding: "4px 8px",
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 500,
                        textTransform: "capitalize",
                      }}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                      textAlign: "center",
                    }}
                  >
                    <button
                      style={{
                        ...buttonBase,
                        background: "#3b82f6",
                        color: "#fff",
                      }}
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
          <div
            style={{
              textAlign: "center",
              padding: "40px 20px",
              color: "#94a3b8",
            }}
          >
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
