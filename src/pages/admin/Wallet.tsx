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

  // Ensure mockTransactions is always an array
  const safeTransactions = mockTransactions || [];

  const { data: pendingRes, isLoading: pendingLoading, error: pendingError } = useQuery(
    ["adminPendingWithdrawals", pendingPage],
    () => getAdminPendingWithdrawals(pendingPage, PENDING_PAGE_SIZE),
    {
      onError: (error) => {
        console.error("Error fetching pending withdrawals:", error);
      }
    }
  );

  // Safe access to pending data
  const pendingData = pendingRes?.data?.data || [];

  // Pagination logic
  const totalPages = Math.ceil(safeTransactions.length / pageSize) || 1;
  const paginatedTransactions = useMemo(() => {
    if (safeTransactions.length === 0) {
      return [];
    }
    const start = (page - 1) * pageSize;
    return safeTransactions.slice(start, start + pageSize);
  }, [page, pageSize, safeTransactions]);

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
        <span className="text-slate-400 text-xs sm:text-sm">
          {formatDate(String(value))}
        </span>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      align: "left",
      render: (value: React.ReactNode) => (
        <span className="text-white font-semibold text-sm sm:text-base">
          {formatCurrency(Number(value))}
        </span>
      ),
    },
    {
      key: "type",
      label: "Type",
      align: "left",
      render: (value: React.ReactNode) => (
        <span className="text-slate-300 text-sm hidden sm:inline">
          {getTypeLabel(String(value))}
        </span>
      ),
    },
    {
      key: "source",
      label: "Source",
      align: "left",
      render: (value: React.ReactNode) => (
        <div className="hidden md:flex items-center gap-2 text-slate-300 text-sm">
          {getSourceIcon(String(value))}
          <span className="capitalize">{String(value)}</span>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (value: React.ReactNode) => (
        <span
          className="px-2 py-1 rounded text-xs font-medium capitalize"
          style={{
            background: `${getStatusColor(String(value))}20`,
            color: getStatusColor(String(value)),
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
    <div className="flex items-center justify-end gap-2 my-4">
      <label htmlFor="page-size" className="text-slate-400 text-sm">
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => setPageSize(Number(e.target.value))}
        className="px-3 py-2 rounded-md border border-slate-600 bg-slate-800 text-white text-sm min-w-16"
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
    <div className="flex gap-3 justify-center items-center my-5 flex-wrap">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className={`px-3 sm:px-4 py-2 rounded-md font-semibold text-white text-sm ${
          page === 1
            ? "bg-slate-600 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
        }`}
      >
        Prev
      </button>

      <div className="flex gap-1 flex-wrap">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-2 sm:px-3 py-2 rounded-md font-medium text-sm ${
              page === i + 1
                ? "bg-blue-500 text-white font-bold"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            } cursor-pointer`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className={`px-3 sm:px-4 py-2 rounded-md font-semibold text-white text-sm ${
          page === totalPages
            ? "bg-slate-600 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="p-2 sm:p-4 bg-slate-900 min-h-screen w-full max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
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
      <div className="mt-4 bg-slate-800 rounded-lg p-2 sm:p-4 border border-slate-600 w-full overflow-x-auto">
        <h3 className="text-white text-lg font-semibold mb-3">
          Pending Withdrawals
        </h3>

        {/* Mobile-first responsive table */}
        <div className="overflow-x-auto w-full">
          <div className="min-w-full w-full">
            {/* Desktop Table */}
            <table className="w-full border-collapse hidden md:table text-sm">
              <thead>
                <tr>
                  <th className="text-left p-2 border-b border-slate-600 text-slate-400 text-sm">
                    Name
                  </th>
                  <th className="text-left p-2 border-b border-slate-600 text-slate-400 text-sm">
                    Email
                  </th>
                  <th className="text-left p-2 border-b border-slate-600 text-slate-400 text-sm">
                    Amount
                  </th>
                  <th className="text-left p-2 border-b border-slate-600 text-slate-400 text-sm">
                    Date
                  </th>
                  <th className="text-left p-2 border-b border-slate-600 text-slate-400 text-sm">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {pendingLoading ? (
                  <tr>
                    <td colSpan={5} className="text-center p-4 text-slate-400">
                      Loading...
                    </td>
                  </tr>
                ) : pendingError ? (
                  <tr>
                    <td colSpan={5} className="text-center p-4 text-red-400">
                      Error loading pending withdrawals
                    </td>
                  </tr>
                ) : pendingData.length > 0 ? (
                  pendingData.map((item: PendingWithdrawal) => (
                    <tr key={item._id} className="hover:bg-slate-700">
                      <td className="p-2 text-white text-sm">
                        {item.userId
                          ? `${item.userId.firstName} ${item.userId.lastName}`
                          : item.companyId?.name}
                      </td>
                      <td className="p-2 text-white text-sm">
                        {item.userId?.email || item.companyId?.email}
                      </td>
                      <td className="p-2 text-white text-sm">
                        {formatCurrency(item.amount)}
                      </td>
                      <td className="p-2 text-white text-sm">
                        {new Date(item.createdAt ?? "").toLocaleDateString()}
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <button
                            className="bg-blue-600 hover:bg-blue-700 text-white border-none px-3 py-2 rounded-md cursor-pointer text-sm"
                            onClick={() => handleConfirm(item)}
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => {
                              setSelectedPending(item);
                              setShowPendingModal(true);
                            }}
                            className="bg-green-600 hover:bg-green-700 text-white border-none px-3 py-2 rounded-md cursor-pointer text-sm"
                          >
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center p-4 text-slate-400">
                      No pending withdrawals
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Mobile Cards */}
            <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {pendingLoading ? (
                <div className="col-span-full text-center p-4 text-slate-400">Loading...</div>
              ) : pendingError ? (
                <div className="col-span-full text-center p-4 text-red-400">
                  Error loading pending withdrawals
                </div>
              ) : pendingData.length > 0 ? (
                pendingData.map((item: PendingWithdrawal) => (
                  <div
                    key={item._id}
                    className="bg-slate-700 rounded-lg p-4 space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-medium text-sm truncate">
                          {item.userId
                            ? `${item.userId.firstName} ${item.userId.lastName}`
                            : item.companyId?.name}
                        </div>
                        <div className="text-slate-400 text-xs truncate">
                          {item.userId?.email || item.companyId?.email}
                        </div>
                      </div>
                      <div className="text-white font-semibold text-sm ml-2">
                        {formatCurrency(item.amount)}
                      </div>
                    </div>
                    <div className="text-slate-400 text-xs">
                      {new Date(item.createdAt ?? "").toLocaleDateString()}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white border-none px-2 py-2 rounded-md cursor-pointer text-xs"
                        onClick={() => handleConfirm(item)}
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPending(item);
                          setShowPendingModal(true);
                        }}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none px-2 py-2 rounded-md cursor-pointer text-xs"
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center p-4 text-slate-400">
                  No pending withdrawals
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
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
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeDetailsModal}
        >
          <div
            className="bg-slate-800 rounded-xl p-6 w-full max-w-md sm:max-w-lg text-white relative max-h-screen overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg sm:text-xl font-semibold">
                Transaction Details
              </h2>
              <button
                onClick={closeDetailsModal}
                className="bg-none border-none text-slate-400 text-2xl cursor-pointer p-0 w-8 h-8 flex items-center justify-center hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4">
              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Reference
                </label>
                <span className="text-white font-medium text-sm sm:text-base">
                  {selectedTransaction.reference}
                </span>
              </div>

              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Date & Time
                </label>
                <span className="text-white text-sm sm:text-base">
                  {formatDate(selectedTransaction.date)}
                </span>
              </div>

              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Amount
                </label>
                <span className="text-white font-semibold text-lg">
                  {formatCurrency(selectedTransaction.amount)}
                </span>
              </div>

              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Type
                </label>
                <span className="text-white text-sm sm:text-base">
                  {getTypeLabel(selectedTransaction.type)}
                </span>
              </div>

              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Source
                </label>
                <div className="flex items-center gap-2 text-white">
                  {getSourceIcon(selectedTransaction.source)}
                  <span className="capitalize text-sm sm:text-base">
                    {selectedTransaction.source}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Status
                </label>
                <span
                  className="px-3 py-1 rounded-md text-sm font-medium capitalize"
                  style={{
                    background: `${getStatusColor(
                      selectedTransaction.status
                    )}20`,
                    color: getStatusColor(selectedTransaction.status),
                  }}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <div>
                <label className="text-slate-400 text-sm block mb-1">
                  Description
                </label>
                <span className="text-slate-300 text-sm">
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
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
          onClick={() => setShowPendingModal(false)}
        >
          <div
            className="bg-slate-800 rounded-xl p-6 w-full max-w-md sm:max-w-lg text-white relative max-h-screen overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg sm:text-xl font-semibold">
                Withdrawal Details
              </h2>
              <button
                onClick={() => setShowPendingModal(false)}
                className="bg-none border-none text-slate-400 text-2xl cursor-pointer p-0 w-8 h-8 flex items-center justify-center hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="grid gap-3 text-sm">
              <div>
                <strong className="text-slate-300">Agent Name:</strong>
                <span className="text-white ml-2">
                  {selectedPending.agentName}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Agent Email:</strong>
                <span className="text-white ml-2">
                  {selectedPending.agentEmail}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Agent Branch:</strong>
                <span className="text-white ml-2">
                  {selectedPending.agentBranch}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Name:</strong>
                <span className="text-white ml-2">
                  {selectedPending.userId
                    ? `${selectedPending.userId.firstName} ${selectedPending.userId.lastName}`
                    : selectedPending.companyId?.name}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Email:</strong>
                <span className="text-white ml-2">
                  {selectedPending.userId?.email ||
                    selectedPending.companyId?.email}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Amount:</strong>
                <span className="text-white ml-2 font-semibold">
                  {formatCurrency(selectedPending.amount)}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Requested At:</strong>
                <span className="text-white ml-2">
                  {new Date(selectedPending.createdAt ?? "").toLocaleString()}
                </span>
              </div>
              <div>
                <strong className="text-slate-300">Status:</strong>
                <span className="text-white ml-2 capitalize">
                  {selectedPending.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {otpModalOpen && pendingToConfirm && (
        <div className="fixed inset-0 w-full h-full bg-black bg-opacity-35 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-700 rounded-2xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md shadow-2xl flex flex-col gap-4">
            <div className="text-white font-bold text-xl sm:text-2xl mb-1">
              OTP Verification
            </div>
            <div className="text-slate-300 text-sm mb-2">
              Please enter the OTP to confirm the withdrawal for{" "}
              {pendingToConfirm.userId?.firstName ||
                pendingToConfirm.companyId?.name}
              .
            </div>
            <div className="bg-slate-900 rounded-lg p-4 sm:p-5 mb-2">
              <div className="text-white font-semibold mb-2">
                Withdrawal Details
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-300">
                <div>Agent:</div>
                <div className="font-medium text-white">
                  {pendingToConfirm.agentName}
                </div>
                <div>Amount:</div>
                <div className="font-medium text-white">
                  {formatCurrency(pendingToConfirm.amount)}
                </div>
                <div>Requested At:</div>
                <div className="font-medium text-white">
                  {new Date(pendingToConfirm.createdAt ?? "").toLocaleString()}
                </div>
              </div>
            </div>
            <div>
              <div className="text-slate-300 text-sm mb-2">Enter OTP:</div>
              <input
                type="text"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full rounded-lg bg-slate-700 text-white border border-slate-300 p-3 text-base text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {otpError && (
                <div className="text-red-400 text-xs mt-1">{otpError}</div>
              )}
            </div>
            <div className="flex gap-4 justify-end">
              <button
                onClick={() => {
                  setOtpModalOpen(false);
                  setOtpError("");
                }}
                className="bg-transparent border-2 border-slate-300 text-slate-300 rounded-lg px-6 py-2 font-semibold text-sm cursor-pointer hover:bg-slate-600"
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
                className="bg-green-600 hover:bg-green-700 border-none text-white rounded-lg px-6 py-2 font-bold text-sm cursor-pointer"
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
