import React, { useState, useEffect } from "react";
import { Eye, Download, Calendar, DollarSign, User } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { getUserTransactions } from "../../api/userTransactions";
import { getCurrentUser } from "../../api/auth";

interface Transaction {
  _id: string;
  senderUserId: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  receiverUserId: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  amount: number;
  description: string;
  status: "completed" | "pending" | "failed";
  transactionType: string;
  transactionReference: string;
  completedAt: string;
  createdAt: string;
  updatedAt: string;
}

interface UserWalletHistoryTableProps {
  type?: "all" | "sent" | "received";
  currentUserId?: string;
}

const UserWalletHistoryTable: React.FC<UserWalletHistoryTableProps> = ({
  type = "all",
  currentUserId,
}) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState<string | undefined>(currentUserId);

  useEffect(() => {
    const fetchUserAndTransactions = async () => {
      try {
        setLoading(true);
        // Get current user
        const user = await getCurrentUser();
        setUserId(user?.id);
        // Get transactions
        const data = await getUserTransactions();
        setTransactions(data);
      } catch (err) {
        setError("Failed to fetch transactions or user");
        console.error("Error fetching transactions or user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserAndTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const data = await getUserTransactions();
      setTransactions(data);
    } catch (err) {
      setError("Failed to fetch transactions");
      console.error("Error fetching transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  // Filter transactions based on type
  const filteredTransactions = transactions.filter((transaction) => {
    if (type === "all") return true;
    if (type === "sent" && userId) {
      return transaction.senderUserId._id === userId;
    }
    if (type === "received" && userId) {
      return transaction.receiverUserId._id === userId;
    }
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "#10b981";
      case "pending":
        return "#f59e0b";
      case "failed":
        return "#ef4444";
      default:
        return "#94a3b8";
    }
  };

  const getTransactionType = (transaction: Transaction) => {
    if (!userId) return "transfer";
    return transaction.senderUserId._id === userId ? "sent" : "received";
  };

  const getOtherParty = (transaction: Transaction) => {
    if (!userId) {
      return transaction.receiverUserId
        ? `${transaction.receiverUserId.firstName ?? ""} ${
            transaction.receiverUserId.lastName ?? ""
          }`
        : "";
    }
    const isOutgoing = transaction.senderUserId._id === userId;
    const otherParty = isOutgoing
      ? transaction.receiverUserId
      : transaction.senderUserId;
    return otherParty
      ? `${otherParty.firstName ?? ""} ${otherParty.lastName ?? ""}`
      : "";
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

  const formatAmount = (amount: number, transactionType: string) => {
    const prefix = transactionType === "sent" ? "-" : "+";
    const color = transactionType === "sent" ? "#ef4444" : "#10b981";
    return (
      <span style={{ color, fontWeight: 600 }}>
        {prefix}${amount.toLocaleString()}
      </span>
    );
  };

  const handleView = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowModal(true);
  };

  const handleDownloadTransaction = (transaction: Transaction) => {
    const csvContent = [
      "ID,Type,Amount,Description,Status,Reference,Date,Sender,Receiver",
      `${transaction._id},${getTransactionType(transaction)},${
        transaction.amount
      },"${transaction.description}",${transaction.status},${
        transaction.transactionReference
      },${transaction.completedAt},"${transaction.senderUserId.firstName} ${
        transaction.senderUserId.lastName
      }","${transaction.receiverUserId.firstName} ${
        transaction.receiverUserId.lastName
      }"`,
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transaction-${transaction.transactionReference}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTransaction(null);
  };

  const columns: TableColumn<Transaction>[] = [
    {
      key: "transactionType",
      label: "Type",
      align: "left",
      render: (_: React.ReactNode, transaction: Transaction) => {
        const transactionType = getTransactionType(transaction);
        const icon =
          transactionType === "sent" ? (
            <DollarSign size={16} color="#ef4444" />
          ) : (
            <DollarSign size={16} color="#10b981" />
          );
        return (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {icon}
            <span style={{ textTransform: "capitalize" }}>
              {transactionType}
            </span>
          </div>
        );
      },
    },
    {
      key: "amount",
      label: "Amount",
      align: "right",
      render: (_: React.ReactNode, transaction: Transaction) => {
        const transactionType = getTransactionType(transaction);
        return formatAmount(transaction.amount, transactionType);
      },
    },
    {
      key: "custom" as keyof Transaction,
      label: userId
        ? type === "sent"
          ? "To"
          : type === "received"
          ? "From"
          : "Party"
        : "Receiver",
      align: "left",
      render: (_: React.ReactNode, transaction: Transaction) => (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <User size={14} color="#94a3b8" />
          {getOtherParty(transaction)}
        </div>
      ),
    },
    {
      key: "description",
      label: "Description",
      align: "left",
      render: (value: React.ReactNode) => (
        <span
          style={{
            maxWidth: "200px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            display: "block",
          }}
        >
          {String(value)}
        </span>
      ),
    },
    {
      key: "completedAt",
      label: "Date",
      align: "left",
      render: (value: React.ReactNode) => (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Calendar size={14} color="#94a3b8" />
          {formatDate(String(value))}
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (value: React.ReactNode) => (
        <span
          style={{
            background: getStatusColor(String(value)) + "20",
            color: getStatusColor(String(value)),
            padding: "4px 12px",
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 500,
            textTransform: "capitalize",
          }}
        >
          {String(value)}
        </span>
      ),
    },
    {
      key: "transactionReference",
      label: "Reference",
      align: "left",
      render: (value: React.ReactNode) => (
        <span style={{ color: "#94a3b8", fontSize: 12 }}>{String(value)}</span>
      ),
    },
  ];

  const actions = (transaction: Transaction): TableAction[] => [
    {
      label: "",
      onClick: () => handleView(transaction),
      backgroundColor: "#2563eb",
      color: "#fff",
      icon: <Eye size={12} />,
    },
    {
      label: "",
      onClick: () => handleDownloadTransaction(transaction),
      backgroundColor: "#10b981",
      color: "#fff",
      icon: <Download size={12} />,
    },
  ];

  const getTitle = () => {
    switch (type) {
      case "sent":
        return "Sent Transactions";
      case "received":
        return "Received Transactions";
      default:
        return "Transaction History";
    }
  };

  if (loading) {
    return (
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        Loading transactions...
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          textAlign: "center",
          color: "#ef4444",
        }}
      >
        {error}
        <button
          onClick={fetchTransactions}
          style={{
            marginLeft: 16,
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <ReusableTable
        title={getTitle()}
        columns={columns}
        data={filteredTransactions}
        actions={actions}
        emptyMessage="No transactions found"
        showSearch={true}
        searchPlaceholder="Search transactions..."
        maxHeight="500px"
        compact={true}
      />

      {/* Transaction Detail Modal */}
      {showModal && selectedTransaction && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 20,
          }}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              maxWidth: 500,
              width: "100%",
              border: "1px solid #334155",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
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
                onClick={closeModal}
                style={{
                  background: "none",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                  fontSize: 24,
                  padding: 0,
                }}
              >
                ×
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Type</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <DollarSign
                    size={16}
                    color={
                      getTransactionType(selectedTransaction) === "sent"
                        ? "#ef4444"
                        : "#10b981"
                    }
                  />
                  <span
                    style={{
                      color: "#fff",
                      fontWeight: 500,
                      textTransform: "capitalize",
                    }}
                  >
                    {getTransactionType(selectedTransaction)}
                  </span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Amount</span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
                  ${selectedTransaction.amount.toLocaleString()}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>From</span>
                <span style={{ color: "#fff", fontWeight: 500 }}>
                  {selectedTransaction.senderUserId.firstName}{" "}
                  {selectedTransaction.senderUserId.lastName}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>To</span>
                <span style={{ color: "#fff", fontWeight: 500 }}>
                  {selectedTransaction.receiverUserId.firstName}{" "}
                  {selectedTransaction.receiverUserId.lastName}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Date</span>
                <span style={{ color: "#fff", fontWeight: 500 }}>
                  {formatDate(selectedTransaction.completedAt)}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Status</span>
                <span
                  style={{
                    background:
                      getStatusColor(selectedTransaction.status) + "20",
                    color: getStatusColor(selectedTransaction.status),
                    padding: "4px 12px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 500,
                    textTransform: "capitalize",
                  }}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span style={{ color: "#94a3b8", fontSize: 14 }}>
                  Reference
                </span>
                <span style={{ color: "#fff", fontWeight: 500, fontSize: 13 }}>
                  {selectedTransaction.transactionReference}
                </span>
              </div>

              <div
                style={{
                  padding: "16px",
                  background: "#334155",
                  borderRadius: 8,
                }}
              >
                <span
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Description
                </span>
                <span style={{ color: "#fff", fontSize: 14 }}>
                  {selectedTransaction.description}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserWalletHistoryTable;
