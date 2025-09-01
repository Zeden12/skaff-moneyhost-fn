import React, { useState, useMemo } from "react";
import { Eye } from "lucide-react";
import ReusableTable from "../common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { Withdrawal, WithdrawalStatus } from "../../types/Withdrawal";

const mockWithdrawals: Withdrawal[] = [
  {
    id: "w1",
    date: "2024-06-01",
    amount: 200000,
    status: "Pending",
    agent: "Agent A",
  },
  {
    id: "w2",
    date: "2024-05-28",
    amount: 500000,
    status: "Completed",
    agent: "Agent B",
  },
  {
    id: "w3",
    date: "2024-05-15",
    amount: 300000,
    status: "Rejected",
    agent: "Agent C",
  },
  {
    id: "w4",
    date: "2024-05-10",
    amount: 100000,
    status: "Completed",
    agent: "Agent A",
  },
  {
    id: "w5",
    date: "2024-05-05",
    amount: 150000,
    status: "Pending",
    agent: "Agent B",
  },
];

const statusOptions: ("All" | WithdrawalStatus)[] = [
  "All",
  "Pending",
  "Completed",
  "Rejected",
];

const statusColors: Record<WithdrawalStatus, string> = {
  Pending: "#f59e0b",
  Completed: "#10b981",
  Rejected: "#ef4444",
};

interface WithdrawalsTableProps {
  onViewDetails?: (withdrawal: Withdrawal) => void;
}

const WithdrawalsTable: React.FC<WithdrawalsTableProps> = ({
  onViewDetails,
}) => {
  const [page, setPage] = useState<number>(1);
  const [status, setStatus] = useState<"All" | WithdrawalStatus>("All");
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<Withdrawal | null>(null);
  const [showModal, setShowModal] = useState(false);
  const pageSize = 5;

  const filteredWithdrawals = useMemo(() => {
    return mockWithdrawals.filter(
      (w) => status === "All" || w.status === status
    );
  }, [status]);

  const totalPages = Math.ceil(filteredWithdrawals.length / pageSize) || 1;
  
  const paginatedWithdrawals = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredWithdrawals.slice(start, start + pageSize);
  }, [filteredWithdrawals, page]);

  // Reset page when status filter changes
  React.useEffect(() => {
    setPage(1);
  }, [status]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleViewDetails = (withdrawal: Withdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setShowModal(true);
    if (onViewDetails) {
      onViewDetails(withdrawal);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedWithdrawal(null);
  };

  const columns: TableColumn<Withdrawal>[] = [
    {
      key: "date",
      label: "Date",
      align: "left",
      render: (value: React.ReactNode) => (
        <span style={{ color: "#94a3b8", fontSize: 13 }}>
          {formatDate(String(value))}
        </span>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      align: "right",
      render: (value: React.ReactNode) => (
        <span style={{ color: "#fff", fontWeight: 600 }}>
          {Number(value).toLocaleString()} RWF
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (value: React.ReactNode) => {
        const status = String(value) as WithdrawalStatus;
        return (
          <span
            style={{
              color: statusColors[status] || "#94a3b8",
              fontWeight: 600,
              fontSize: 11,
              padding: "4px 8px",
              borderRadius: 6,
              background: `${statusColors[status] || "#94a3b8"}20`,
              textTransform: "capitalize",
            }}
          >
            {status}
          </span>
        );
      },
    },
    {
      key: "agent",
      label: "Agent",
      align: "left",
      render: (value: React.ReactNode) => (
        <span style={{ color: "#cbd5e1" }}>{String(value)}</span>
      ),
    },
  ];

  const actions = (withdrawal: Withdrawal): TableAction[] => [
    {
      label: "View Details",
      onClick: () => handleViewDetails(withdrawal),
      backgroundColor: "#3b82f6",
      icon: <Eye size={16} />,
    },
  ];

  return (
    <>
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          marginTop: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600 }}>
            Withdrawal History
          </h3>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as "All" | WithdrawalStatus);
              setPage(1);
            }}
            style={{
              background: "#181c2f",
              color: "#fff",
              border: "1px solid #334155",
              borderRadius: 8,
              padding: "6px 14px",
              fontSize: 15,
            }}
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <ReusableTable
          title=""
          columns={columns}
          data={paginatedWithdrawals}
          actions={actions}
          emptyMessage="No withdrawals found."
          showSearch={true}
          searchPlaceholder="Search withdrawals..."
          compact={true}
        />

        {/* Pagination */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 16,
            gap: 8,
          }}
        >
          <button
            onClick={() => setPage((p: number) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{
              background: "#181c2f",
              color: page === 1 ? "#64748b" : "#fff",
              border: "1px solid #334155",
              borderRadius: 8,
              padding: "6px 16px",
              fontWeight: 500,
              fontSize: 15,
              cursor: page === 1 ? "not-allowed" : "pointer",
            }}
          >
            Prev
          </button>
          <span style={{ color: "#fff", alignSelf: "center" }}>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p: number) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{
              background: "#181c2f",
              color: page === totalPages ? "#64748b" : "#fff",
              border: "1px solid #334155",
              borderRadius: 8,
              padding: "6px 16px",
              fontWeight: 500,
              fontSize: 15,
              cursor: page === totalPages ? "not-allowed" : "pointer",
            }}
          >
            Next
          </button>
        </div>
      </div>

      {/* Withdrawal Details Modal */}
      {showModal && selectedWithdrawal && (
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
          onClick={closeModal}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              maxWidth: 500,
              width: "100%",
              border: "1px solid #334155",
            }}
            onClick={(e) => e.stopPropagation()}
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
                Withdrawal Details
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
                <span style={{ color: "#94a3b8", fontSize: 14 }}>ID</span>
                <span style={{ color: "#fff", fontWeight: 500 }}>
                  {selectedWithdrawal.id}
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
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Amount</span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
                  {selectedWithdrawal.amount.toLocaleString()} RWF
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
                  {formatDate(selectedWithdrawal.date)}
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
                    background: `${statusColors[selectedWithdrawal.status]}20`,
                    color: statusColors[selectedWithdrawal.status],
                    padding: "4px 12px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 500,
                    textTransform: "capitalize",
                  }}
                >
                  {selectedWithdrawal.status}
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
                  {selectedWithdrawal.agent}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WithdrawalsTable;
