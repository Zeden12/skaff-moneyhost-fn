import React, { useState, useEffect } from "react";
import { Eye, Calendar, DollarSign, User } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { getMyCompanyWalletTransactions } from "../../api/companyWallet";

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
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  // Fetch transactions from API
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await getMyCompanyWalletTransactions(type, pagination.page, 10);
        
        if (response.success) {
          setTransactions(response.data.transactions);
          setPagination({
            page: response.data.page,
            totalPages: response.data.totalPages,
            total: response.data.total,
          });
        } else {
          setError('Failed to fetch transactions');
        }
      } catch (err) {
        console.error('Error fetching transactions:', err);
        setError('Failed to fetch transactions');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [type, pagination.page]);

  // Reset page when type changes
  useEffect(() => {
    setPagination(prev => ({ ...prev, page: 1 }));
  }, [type]);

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

  const closeModal = () => {
    setShowModal(false);
    setSelectedTransaction(null);
  };

  const columns: TableColumn<Transaction>[] = [
    {
      key: "type",
      label: "Type",
      align: "left",
      render: (value: React.ReactNode) => {
        const type = typeof value === "string" ? value : String(value);
        return (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {getTypeIcon(type)}
            <span style={{ textTransform: "capitalize" }}>{type}</span>
          </div>
        );
      },
    },
    {
      key: "amount",
      label: "Amount",
      align: "left",
      render: (value: React.ReactNode) => {
        const amount = typeof value === "string" ? value : String(value);
        return <span style={{ fontWeight: 600 }}>{amount}</span>;
      },
    },
    {
      key: "agent",
      label: "Agent",
      align: "left",
      render: (value: React.ReactNode) => {
        const agent = typeof value === "string" ? value : String(value);
        return (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <User size={14} color="#94a3b8" />
            {agent}
          </div>
        );
      },
    },
    {
      key: "date",
      label: "Date",
      align: "left",
      render: (value: React.ReactNode) => {
        const dateStr = typeof value === "string" ? value : String(value);
        const date = new Date(dateStr);
        return (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Calendar size={14} color="#94a3b8" />
            {isNaN(date.getTime()) ? "-" : date.toLocaleDateString()}
          </div>
        );
      },
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => {
        const status = typeof value === "string" ? value : String(value);
        return (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: getStatusColor(status),
              }}
            />
            <span
              style={{
                color: getStatusColor(status),
                fontWeight: 600,
                textTransform: "capitalize",
              }}
            >
              {status}
            </span>
          </div>
        );
      },
    },
    {
      key: "reference",
      label: "Reference",
      align: "left",
      render: (value: React.ReactNode) => {
        const ref = typeof value === "string" ? value : String(value);
        return (
          <span style={{ fontFamily: "monospace", fontSize: 12 }}>{ref}</span>
        );
      },
    },
  ];

  const actions: TableAction<Transaction>[] = [
    {
      label: "View",
      onClick: handleView,
      color: "#fff",
      backgroundColor: "#3b82f6",
      icon: <Eye size={16} />,
    },
  ];

  return (
    <div>
      {loading ? (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          padding: '40px',
          color: '#94a3b8'
        }}>
          Loading transactions...
        </div>
      ) : error ? (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          padding: '40px',
          color: '#ef4444'
        }}>
          {error}
        </div>
      ) : (
        <ReusableTable
          columns={columns}
          data={transactions}
          actions={actions}
          emptyMessage={`No ${type} transactions found.`}
        />
      )}

      {/* Modal */}
      {showModal && selectedTransaction && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              maxWidth: 500,
              width: "90%",
              color: "#fff",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: "0 0 16px 0", fontSize: 18, fontWeight: 600 }}>
              Transaction Details
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <strong>Reference:</strong> {selectedTransaction.reference}
              </div>
              <div>
                <strong>Type:</strong>{" "}
                <span style={{ textTransform: "capitalize" }}>
                  {selectedTransaction.type}
                </span>
              </div>
              <div>
                <strong>Amount:</strong> {selectedTransaction.amount}
              </div>
              <div>
                <strong>Agent:</strong> {selectedTransaction.agent}
              </div>
              <div>
                <strong>Date:</strong>{" "}
                {new Date(selectedTransaction.date).toLocaleDateString()}
              </div>
              <div>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color: getStatusColor(selectedTransaction.status),
                    fontWeight: 600,
                    textTransform: "capitalize",
                  }}
                >
                  {selectedTransaction.status}
                </span>
              </div>
              {selectedTransaction.notes && (
                <div>
                  <strong>Notes:</strong> {selectedTransaction.notes}
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 12,
                marginTop: 24,
              }}
            >
              <button
                onClick={closeModal}
                style={{
                  padding: "8px 16px",
                  background: "#374151",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyWalletHistoryTable;
