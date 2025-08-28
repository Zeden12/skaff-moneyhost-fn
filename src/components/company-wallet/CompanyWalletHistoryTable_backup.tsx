import React, { useState } from "react";
import { Eye, Download, Calendar, DollarSign, User } from "lucide-react";

interface Transaction {
  id: string;
  type: "deposit" | "withdraw" | "save";
  amount: string;
  agent: string;
  date: string;
  status: "completed" | "pending" | "failed";
  reference: string;
  notes?: string;
}

interface CompanyWalletHistoryTableProps {
  type: "deposit" | "withdraw" | "save";
}

const CompanyWalletHistoryTable: React.FC<CompanyWalletHistoryTableProps> = ({
  type,
}) => {
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Mock data based on type
  const getMockData = (): Transaction[] => {
    const baseData = [
      {
        id: "1",
        type: "deposit" as const,
        amount: "$50,000",
        agent: "Agent Smith",
        date: "2024-01-15",
        status: "completed" as const,
        reference: "DEP-2024-001",
        notes: "Monthly deposit for operations",
      },
      {
        id: "2",
        type: "withdraw" as const,
        amount: "$25,000",
        agent: "Agent Johnson",
        date: "2024-01-14",
        status: "completed" as const,
        reference: "WTH-2024-001",
        notes: "Emergency withdrawal for equipment",
      },
      {
        id: "3",
        type: "save" as const,
        amount: "$100,000",
        agent: "System",
        date: "2024-01-13",
        status: "completed" as const,
        reference: "SAV-2024-001",
        notes: "Long-term savings deposit",
      },
      {
        id: "4",
        type: "deposit" as const,
        amount: "$75,000",
        agent: "Agent Davis",
        date: "2024-01-12",
        status: "pending" as const,
        reference: "DEP-2024-002",
        notes: "Investment deposit",
      },
      {
        id: "5",
        type: "withdraw" as const,
        amount: "$30,000",
        agent: "Agent Wilson",
        date: "2024-01-11",
        status: "failed" as const,
        reference: "WTH-2024-002",
        notes: "Failed withdrawal attempt",
      },
    ];

    return baseData.filter((transaction) => transaction.type === type);
  };

  const transactions = getMockData();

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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <DollarSign size={16} color="#10b981" />;
      case "withdraw":
        return <DollarSign size={16} color="#ef4444" />;
      case "save":
        return <DollarSign size={16} color="#3b82f6" />;
      default:
        return <DollarSign size={16} />;
    }
  };

  const handleView = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowModal(true);
  };

  const handleDownload = () => {
    // Mock download functionality
    const csvContent = transactions
      .map(
        (t) =>
          `${t.id},${t.type},${t.amount},${t.agent},${t.date},${t.status},${t.reference}`
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `company-wallet-${type}-history.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleDownloadTransaction = (transaction: Transaction) => {
    // Download individual transaction
    const csvContent = `${transaction.id},${transaction.type},${transaction.amount},${transaction.agent},${transaction.date},${transaction.status},${transaction.reference}`;

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transaction-${transaction.reference}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTransaction(null);
  };

  return (
    <>
      <div style={{ marginTop: 32 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 12,
          }}
        >
          <button
            onClick={handleDownload}
            style={{
              background: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 16px",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 2px 8px #10b98122",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#059669")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#10b981")}
          >
            <Download size={16} />
            Download All
          </button>
        </div>
        <div
          style={{
            marginBottom: 16,
          }}
        >
          <h3
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: "#fff",
              margin: 0,
            }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)} History
          </h3>
        </div>

        <div
          style={{
            background: "#1e293b",
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid #334155",
          }}
        >
          <div
            style={{
              overflowX: "auto",
              maxWidth: "100%",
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
                    background: "#334155",
                    borderBottom: "1px solid #475569",
                  }}
                >
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "#e2e8f0",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Type
                  </th>
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "#e2e8f0",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Amount
                  </th>
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "#e2e8f0",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Agent
                  </th>
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "#e2e8f0",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Date
                  </th>
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "#e2e8f0",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Status
                  </th>
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "#e2e8f0",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Reference
                  </th>
                  <th
                    style={{
                      padding: "16px 12px",
                      textAlign: "center",
                      fontWeight: 600,
                      color: "#e2e8f0",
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
                {transactions.map((transaction, index) => (
                  <tr
                    key={transaction.id}
                    style={{
                      borderBottom:
                        index < transactions.length - 1
                          ? "1px solid #334155"
                          : "none",
                      transition: "background 0.2s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = "#334155";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <td style={{ padding: "16px 12px", color: "#e2e8f0" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        {getTypeIcon(transaction.type)}
                        <span style={{ textTransform: "capitalize" }}>
                          {transaction.type}
                        </span>
                      </div>
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#e2e8f0",
                        fontWeight: 600,
                      }}
                    >
                      {transaction.amount}
                    </td>
                    <td style={{ padding: "16px 12px", color: "#e2e8f0" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <User size={14} color="#94a3b8" />
                        {transaction.agent}
                      </div>
                    </td>
                    <td style={{ padding: "16px 12px", color: "#e2e8f0" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <Calendar size={14} color="#94a3b8" />
                        {transaction.date}
                      </div>
                    </td>
                    <td style={{ padding: "16px 12px" }}>
                      <span
                        style={{
                          background: getStatusColor(transaction.status) + "20",
                          color: getStatusColor(transaction.status),
                          padding: "4px 12px",
                          borderRadius: 20,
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
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: 13,
                      }}
                    >
                      {transaction.reference}
                    </td>
                    <td style={{ padding: "16px 12px", textAlign: "center" }}>
                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          justifyContent: "center",
                        }}
                      >
                        <button
                          onClick={() => handleView(transaction)}
                          style={{
                            background: "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: 6,
                            padding: "6px 12px",
                            fontSize: 12,
                            fontWeight: 500,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            transition: "all 0.2s",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.background = "#1e40af";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.background = "#2563eb";
                          }}
                        >
                          <Eye size={14} />
                          View
                        </button>
                        <button
                          onClick={() => handleDownloadTransaction(transaction)}
                          style={{
                            background: "#10b981",
                            color: "#fff",
                            border: "none",
                            borderRadius: 6,
                            padding: "6px 12px",
                            fontSize: 12,
                            fontWeight: 500,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            transition: "all 0.2s",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.background = "#059669";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.background = "#10b981";
                          }}
                        >
                          <Download size={14} />
                          Download
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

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
                  {getTypeIcon(selectedTransaction.type)}
                  <span
                    style={{
                      color: "#fff",
                      fontWeight: 500,
                      textTransform: "capitalize",
                    }}
                  >
                    {selectedTransaction.type}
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
                  {selectedTransaction.amount}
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
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Agent</span>
                <span style={{ color: "#fff", fontWeight: 500 }}>
                  {selectedTransaction.agent}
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
                  {selectedTransaction.date}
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
                  {selectedTransaction.reference}
                </span>
              </div>

              {selectedTransaction.notes && (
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
                    Notes
                  </span>
                  <span style={{ color: "#fff", fontSize: 14 }}>
                    {selectedTransaction.notes}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CompanyWalletHistoryTable;
