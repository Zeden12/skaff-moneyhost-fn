import type { PendingWithdrawal } from "../../types/PendingWithdrawal";
import React, { useState, useMemo } from "react";
import WalletOverview from "../../components/admin-wallet/WalletOverview";
import ReusableTable from "../../components/common/ReusableTable";
import { TableColumn, TableAction } from "../../types/Table";
import { User, Building, Eye } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getAdminPendingWithdrawals } from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { approveWithdrawalAdmin } from "../../api/withdrawal";
import { toast } from "sonner";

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

type WalletProps = object;

// Mock data for demonstration
const mockWalletData = {
  totalBalance: 125750,
  transferFees: 45600,
  withdrawalFees: 32150,
  interestReserved: 38000,
  otherIncome: 10000,
};

const mockTransactions: WalletTransaction[] = [
  {
    id: "txn_001",
    date: "2024-01-15T10:30:00Z",
    amount: 150.0,
    type: "transfer_fee",
    source: "user",
    status: "success",
    reference: "TXN-2024-001",
    description: "Transfer fee from user transaction",
  },
  {
    id: "txn_002",
    date: "2024-01-15T09:15:00Z",
    amount: 75.5,
    type: "withdrawal_fee",
    source: "user",
    status: "success",
    reference: "TXN-2024-002",
    description: "Withdrawal processing fee",
  },
  {
    id: "txn_003",
    date: "2024-01-14T16:45:00Z",
    amount: 2500.0,
    type: "interest_reserved",
    source: "company",
    status: "pending",
    reference: "TXN-2024-003",
    description: "Interest amount reserved for payout",
  },
  {
    id: "txn_004",
    date: "2024-01-14T14:20:00Z",
    amount: 200.0,
    type: "transfer_fee",
    source: "company",
    status: "success",
    reference: "TXN-2024-004",
    description: "Company transfer fee",
  },
  {
    id: "txn_005",
    date: "2024-01-14T11:30:00Z",
    amount: 500.0,
    type: "other_income",
    source: "user",
    status: "success",
    reference: "TXN-2024-005",
    description: "Service fee from premium user",
  },
  {
    id: "txn_006",
    date: "2024-01-13T17:10:00Z",
    amount: 125.0,
    type: "withdrawal_fee",
    source: "user",
    status: "failed",
    reference: "TXN-2024-006",
    description: "Failed withdrawal attempt",
  },
  {
    id: "txn_007",
    date: "2024-01-13T15:45:00Z",
    amount: 1800.0,
    type: "interest_reserved",
    source: "company",
    status: "success",
    reference: "TXN-2024-007",
    description: "Interest distribution to users",
  },
  {
    id: "txn_008",
    date: "2024-01-13T12:30:00Z",
    amount: 300.0,
    type: "transfer_fee",
    source: "user",
    status: "success",
    reference: "TXN-2024-008",
    description: "Large transfer processing fee",
  },
  {
    id: "txn_009",
    date: "2024-01-12T19:20:00Z",
    amount: 95.0,
    type: "withdrawal_fee",
    source: "user",
    status: "success",
    reference: "TXN-2024-009",
    description: "Standard withdrawal fee",
  },
  {
    id: "txn_010",
    date: "2024-01-12T16:15:00Z",
    amount: 750.0,
    type: "other_income",
    source: "company",
    status: "success",
    reference: "TXN-2024-010",
    description: "Premium service subscription",
  },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30, 50];

const Wallet: React.FC<WalletProps> = () => {
  const queryClient = useQueryClient();
  const [selectedTransaction, setSelectedTransaction] =
    useState<WalletTransaction | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[1]); // Default to 10
  const [pendingPage] = useState(1);
  const [selectedPending, setSelectedPending] =
    useState<PendingWithdrawal | null>(null);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [pendingToConfirm, setPendingToConfirm] =
    useState<PendingWithdrawal | null>(null);
  const [otpValue, setOtpValue] = useState("");
  const [otpError, setOtpError] = useState("");
  const PENDING_PAGE_SIZE = 10;

  const { data: pendingRes, isLoading: pendingLoading } = useQuery(
    ["adminPendingWithdrawals", pendingPage],
    () => getAdminPendingWithdrawals(pendingPage, PENDING_PAGE_SIZE)
  );

  // Pagination logic
  const totalPages = Math.ceil(mockTransactions.length / pageSize) || 1;
  const paginatedTransactions = useMemo(() => {
    const start = (page - 1) * pageSize;
    return mockTransactions.slice(start, start + pageSize);
  }, [page, pageSize]);

  // Reset page when pageSize changes
  React.useEffect(() => {
    setPage(1);
  }, [pageSize]);

  // Helper functions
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

  // Modal handlers
  const handleViewDetails = (transaction: WalletTransaction) => {
    setSelectedTransaction(transaction);
    setShowDetailsModal(true);
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedTransaction(null);
  };

  // Confirm button handler
  const handleConfirm = async (item: PendingWithdrawal) => {
    try {
      await generateOtp("withdrawal");
      setPendingToConfirm(item);
      setOtpModalOpen(true);
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        // @ts-expect-error needed
        toast.error(err.response?.data?.message || "Failed to generate OTP");
      } else {
        toast.error("Failed to generate OTP");
      }
    }
  };

  const handleOtpConfirm = async (otp: string) => {
    if (!pendingToConfirm) return;
    try {
      await verifyOtp("withdrawal", otp);
      await approveWithdrawalAdmin(pendingToConfirm._id, otp);
      toast.success("Withdrawal approved");
      setOtpModalOpen(false);
      queryClient.invalidateQueries(["adminPendingWithdrawals"]);
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        // @ts-expect-error needed
        toast.error(err.response?.data?.message || "OTP verification failed");
      } else {
        toast.error("OTP verification failed");
      }
    }
  };

  // Define table columns
  const columns: TableColumn<WalletTransaction>[] = [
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
      align: "left",
      render: (value: React.ReactNode) => (
        <span style={{ color: "#fff", fontWeight: 600 }}>
          {formatCurrency(Number(value))}
        </span>
      ),
    },
    {
      key: "type",
      label: "Type",
      align: "left",
      render: (value: React.ReactNode) => (
        <span style={{ color: "#cbd5e1" }}>{getTypeLabel(String(value))}</span>
      ),
    },
    {
      key: "source",
      label: "Source",
      align: "left",
      render: (value: React.ReactNode) => (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "#cbd5e1",
          }}
        >
          {getSourceIcon(String(value))}
          {String(value).charAt(0).toUpperCase() + String(value).slice(1)}
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => (
        <span
          style={{
            background: `${getStatusColor(String(value))}20`,
            color: getStatusColor(String(value)),
            padding: "4px 8px",
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 500,
            textTransform: "capitalize",
          }}
        >
          {String(value)}
        </span>
      ),
    },
  ];

  // Define table actions
  const actions = (transaction: WalletTransaction): TableAction[] => [
    {
      label: "View",
      onClick: () => handleViewDetails(transaction),
      color: "#fff",
      backgroundColor: "#3b82f6",
      icon: <Eye size={16} />,
    },
  ];

  // Page size selector
  const pageSizeSelector = (
    <div
      className="admin-page-size-row"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        margin: "8px 0 16px 0",
        justifyContent: "flex-end",
      }}
    >
      <label
        className="admin-page-size-label"
        htmlFor="page-size"
        style={{ color: "#94a3b8", fontSize: 15, marginLeft: 8 }}
      >
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        style={{
          padding: "8px 12px",
          borderRadius: 6,
          border: "1px solid #334155",
          background: "#23263a",
          color: "#fff",
          fontSize: 15,
          marginLeft: 8,
          minWidth: 80,
        }}
      >
        {PAGE_SIZE_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  // Pagination controls
  const pagination = (
    <div
      className="admin-pagination"
      style={{
        display: "flex",
        gap: 12,
        justifyContent: "center",
        alignItems: "center",
        margin: "20px 0",
      }}
    >
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === 1 ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === 1 ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            background: page === i + 1 ? "#3b82f6" : "#23263a",
            color: page === i + 1 ? "#fff" : "#94a3b8",
            fontWeight: page === i + 1 ? 700 : 500,
            cursor: "pointer",
            margin: "0 2px",
          }}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        style={{
          padding: "6px 14px",
          borderRadius: 6,
          border: "none",
          background: page === totalPages ? "#334155" : "#2563eb",
          color: "#fff",
          cursor: page === totalPages ? "not-allowed" : "pointer",
          fontWeight: 600,
        }}
      >
        Next
      </button>
    </div>
  );

  return (
    <div
      style={{
        padding: 16,
        background: "#181c2f",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          marginBottom: 24,
        }}
      >
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#fff",
            margin: "0 0 8px 0",
          }}
        >
          Admin Wallet
        </h1>
      </div>

      <WalletOverview
        totalBalance={mockWalletData.totalBalance}
        transferFees={mockWalletData.transferFees}
        withdrawalFees={mockWalletData.withdrawalFees}
        interestReserved={mockWalletData.interestReserved}
        otherIncome={mockWalletData.otherIncome}
      />

      {/* Pending Withdrawals Table */}
      <div
        style={{
          marginTop: 16,
          background: "#23263a",
          borderRadius: 8,
          padding: 16,
          border: "1px solid #334155",
        }}
      >
        <h3 style={{ color: "#fff", marginBottom: 12 }}>Pending Withdrawals</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th
                style={{
                  textAlign: "left",
                  padding: 8,
                  borderBottom: "1px solid #334155",
                  color: "#94a3b8",
                }}
              >
                Name
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: 8,
                  borderBottom: "1px solid #334155",
                  color: "#94a3b8",
                }}
              >
                Email
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: 8,
                  borderBottom: "1px solid #334155",
                  color: "#94a3b8",
                }}
              >
                Amount
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: 8,
                  borderBottom: "1px solid #334155",
                  color: "#94a3b8",
                }}
              >
                Date
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: 8,
                  borderBottom: "1px solid #334155",
                  color: "#94a3b8",
                }}
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {pendingLoading ? (
              <tr>
                <td
                  colSpan={5}
                  style={{ textAlign: "center", padding: 16, color: "#94a3b8" }}
                >
                  Loading...
                </td>
              </tr>
            ) : pendingRes &&
              pendingRes.success &&
              pendingRes.data.data.length > 0 ? (
              pendingRes.data.data.map((item: PendingWithdrawal) => (
                <tr key={item._id}>
                  <td style={{ padding: 8, color: "#fff" }}>
                    {item.userId
                      ? `${item.userId.firstName} ${item.userId.lastName}`
                      : item.companyId?.name}
                  </td>
                  <td style={{ padding: 8, color: "#fff" }}>
                    {item.userId?.email || item.companyId?.email}
                  </td>
                  <td style={{ padding: 8, color: "#fff" }}>
                    {formatCurrency(item.amount)}
                  </td>
                  <td style={{ padding: 8, color: "#fff" }}>
                    {new Date(item.createdAt ?? "").toLocaleDateString()}
                  </td>
                  <td style={{ padding: 8 }}>
                    <button
                      style={{
                        background: "#2563eb",
                        color: "#fff",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: 6,
                        cursor: "pointer",
                        marginRight: 8,
                      }}
                      onClick={() => handleConfirm(item)}
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPending(item);
                        setShowPendingModal(true);
                      }}
                      style={{
                        background: "#10b981",
                        color: "#fff",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  style={{ textAlign: "center", padding: 16, color: "#94a3b8" }}
                >
                  No pending withdrawals
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 24 }}>
        {pageSizeSelector}
        <ReusableTable
          title="Wallet Activity"
          columns={columns}
          data={paginatedTransactions}
          actions={actions}
          emptyMessage="No transactions found."
          showSearch={true}
          searchPlaceholder="Search transactions..."
        />
        {pagination}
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
              minWidth: 500,
              maxWidth: 600,
              color: "#fff",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>
                Transaction Details
              </h2>
              <button
                onClick={closeDetailsModal}
                style={{
                  background: "none",
                  border: "none",
                  color: "#94a3b8",
                  fontSize: 24,
                  cursor: "pointer",
                  padding: 0,
                  width: 30,
                  height: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Reference
                </label>
                <span style={{ color: "#fff", fontWeight: 500 }}>
                  {selectedTransaction.reference}
                </span>
              </div>

              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Date & Time
                </label>
                <span style={{ color: "#fff" }}>
                  {formatDate(selectedTransaction.date)}
                </span>
              </div>

              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Amount
                </label>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}>
                  {formatCurrency(selectedTransaction.amount)}
                </span>
              </div>

              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Type
                </label>
                <span style={{ color: "#fff" }}>
                  {getTypeLabel(selectedTransaction.type)}
                </span>
              </div>

              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Source
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "#fff",
                  }}
                >
                  {getSourceIcon(selectedTransaction.source)}
                  {selectedTransaction.source.charAt(0).toUpperCase() +
                    selectedTransaction.source.slice(1)}
                </div>
              </div>

              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Status
                </label>
                <span
                  style={{
                    background: `${getStatusColor(
                      selectedTransaction.status
                    )}20`,
                    color: getStatusColor(selectedTransaction.status),
                    padding: "6px 12px",
                    borderRadius: 6,
                    fontSize: 14,
                    fontWeight: 500,
                    textTransform: "capitalize",
                  }}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <div>
                <label
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Description
                </label>
                <span style={{ color: "#cbd5e1" }}>
                  {selectedTransaction.description}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pending Withdrawal Details Modal */}
      {showPendingModal && selectedPending && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowPendingModal(false)}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              minWidth: 400,
              maxWidth: 500,
              color: "#fff",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>
                Withdrawal Details
              </h2>
              <button
                onClick={() => setShowPendingModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#94a3b8",
                  fontSize: 24,
                  cursor: "pointer",
                  padding: 0,
                  width: 30,
                  height: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>
            </div>

            <div style={{ display: "grid", gap: 12 }}>
              {/* Agent Details */}
              <div>
                <strong>Agent Name:</strong> {selectedPending.agentName}
              </div>
              <div>
                <strong>Agent Email:</strong> {selectedPending.agentEmail}
              </div>
              <div>
                <strong>Agent Branch:</strong> {selectedPending.agentBranch}
              </div>
              {/* Requested By */}
              <div>
                <strong>Name:</strong>{" "}
                {selectedPending.userId
                  ? `${selectedPending.userId.firstName} ${selectedPending.userId.lastName}`
                  : selectedPending.companyId?.name}
              </div>
              <div>
                <strong>Email:</strong>{" "}
                {selectedPending.userId?.email ||
                  selectedPending.companyId?.email}
              </div>
              <div>
                <strong>Amount:</strong>{" "}
                {formatCurrency(selectedPending.amount)}
              </div>
              <div>
                <strong>Requested At:</strong>{" "}
                {new Date(selectedPending.createdAt ?? "").toLocaleString()}
              </div>
              <div>
                <strong>Status:</strong> {selectedPending.status}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {otpModalOpen && pendingToConfirm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0, 0, 0, 0.35)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#22396a",
              borderRadius: 14,
              padding: 32,
              minWidth: 320,
              maxWidth: 400,
              width: "95vw",
              boxShadow: "0 4px 32px 0 rgba(0,0,0,0.18)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 22,
                marginBottom: 2,
              }}
            >
              OTP Verification
            </div>
            <div style={{ color: "#cbd5e1", fontSize: 14, marginBottom: 10 }}>
              Please enter the OTP to confirm the withdrawal for{" "}
              {pendingToConfirm.userId?.firstName ||
                pendingToConfirm.companyId?.name}
              .
            </div>
            <div
              style={{
                background: "#181c2f",
                borderRadius: 10,
                padding: 18,
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 16,
                  marginBottom: 10,
                }}
              >
                Withdrawal Details
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  rowGap: 8,
                  columnGap: 12,
                  fontSize: 14,
                  color: "#cbd5e1",
                }}
              >
                <div>Agent</div>
                <div style={{ fontWeight: 500 }}>
                  {pendingToConfirm.agentName}
                </div>
                <div>Amount</div>
                <div style={{ fontWeight: 500 }}>
                  {formatCurrency(pendingToConfirm.amount)}
                </div>
                <div>Requested At</div>
                <div style={{ fontWeight: 500 }}>
                  {new Date(pendingToConfirm.createdAt ?? "").toLocaleString()}
                </div>
              </div>
            </div>
            <div>
              <div style={{ color: "#cbd5e1", fontSize: 13, marginBottom: 6 }}>
                Enter OTP:
              </div>
              <input
                type="text"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                style={{
                  width: "100%",
                  borderRadius: 8,
                  background: "#22396a",
                  color: "#fff",
                  border: "1px solid #cbd5e1",
                  padding: 12,
                  fontSize: 16,
                  textAlign: "center",
                  letterSpacing: "2px",
                }}
              />
              {otpError && (
                <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
                  {otpError}
                </div>
              )}
            </div>
            <div
              style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}
            >
              <button
                onClick={() => {
                  setOtpModalOpen(false);
                  setOtpError("");
                }}
                style={{
                  background: "none",
                  border: "1.5px solid #cbd5e1",
                  color: "#cbd5e1",
                  borderRadius: 8,
                  padding: "8px 24px",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!otpValue) {
                    setOtpError("Please enter the OTP.");
                  } else {
                    handleOtpConfirm(otpValue);
                  }
                }}
                style={{
                  background: "#10b981",
                  border: "none",
                  color: "#fff",
                  borderRadius: 8,
                  padding: "8px 24px",
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                Verify & Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wallet;
