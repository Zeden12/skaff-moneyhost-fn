import React, { useState, useEffect } from "react";
import { Eye, Download, Calendar, DollarSign, User } from "lucide-react";
import { TableColumn, TableAction } from "../../types/Table";
import { getUserTransactions } from "../../api/userTransactions";
import { getCurrentUser } from "../../api/auth";
import TailwindTable from "../common/TailwindTable";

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
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  total?: number;
}

const UserWalletHistoryTable: React.FC<UserWalletHistoryTableProps> = ({
  type = "all",
  currentUserId,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  total,
}) => {
  const safeTotal = total ?? 0;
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

  const paginatedTransactions = filteredTransactions.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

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
          <div className="flex items-center gap-2">
            {icon}
            <span className="capitalize">{transactionType}</span>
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
        <div className="flex items-center gap-1.5 max-w-[220px] overflow-hidden text-ellipsis whitespace-nowrap">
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
        <span className="block max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
          {String(value)}
        </span>
      ),
    },
    {
      key: "completedAt",
      label: "Date",
      align: "left",
      render: (value: React.ReactNode) => (
        <div className="flex items-center gap-1.5 max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap">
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
          className={`capitalize font-medium text-[12px] px-3 py-1 rounded-full`}
          style={{
            background: getStatusColor(String(value)) + "20",
            color: getStatusColor(String(value)),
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
        <span className="text-slate-400 text-xs">{String(value)}</span>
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
      <div>
        <TailwindTable
          columns={columns}
          data={paginatedTransactions}
          actions={actions}
          emptyMessage={
            loading ? "Loading..." : error || "No transactions found"
          }
          compact
        />
        <div className="text-center text-slate-400 mt-4">
          Loading transactions...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#1e293b] rounded-xl p-6 border border-[#334155] text-center text-red-500">
        {error}
        <button
          onClick={fetchTransactions}
          className="ml-4 bg-blue-600 text-white rounded px-4 py-2 font-semibold"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <TailwindTable
        title={getTitle()}
        columns={columns}
        data={paginatedTransactions}
        actions={actions}
        emptyMessage="No transactions found"
        showSearch={true}
        searchPlaceholder="Search transactions..."
        compact={true}
      />
      <div className="flex items-center gap-3 mt-6 justify-end">
        <span className="text-slate-400 text-[15px]">
          Displaying {(page - 1) * pageSize + 1}-
          {Math.min(page * pageSize, safeTotal)} of {safeTotal}
        </span>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
            page === 1
              ? "text-slate-500 cursor-not-allowed"
              : "text-white cursor-pointer"
          }`}
        >
          &#60;
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page * pageSize >= safeTotal}
          className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
            page * pageSize >= safeTotal
              ? "text-slate-500 cursor-not-allowed"
              : "text-white cursor-pointer"
          }`}
        >
          &#62;
        </button>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="px-3 py-1.5 rounded-md bg-[#23263a] text-white border border-[#334155]"
        >
          {[5, 10, 20].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
      {/* Transaction Detail Modal */}
      {showModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[1000] p-5">
          <div className="bg-[#1e293b] rounded-xl p-6 max-w-[500px] w-full border border-[#334155] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white text-xl font-semibold m-0">
                Transaction Details
              </h3>
              <button
                onClick={closeModal}
                className="bg-none border-none text-slate-400 cursor-pointer text-2xl p-0"
              >
                ×
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">Type</span>
                <div className="flex items-center gap-2">
                  <DollarSign
                    size={16}
                    color={
                      getTransactionType(selectedTransaction) === "sent"
                        ? "#ef4444"
                        : "#10b981"
                    }
                  />
                  <span className="text-white font-medium capitalize">
                    {getTransactionType(selectedTransaction)}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">Amount</span>
                <span className="text-white font-semibold text-lg">
                  ${selectedTransaction.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">From</span>
                <span className="text-white font-medium">
                  {selectedTransaction.senderUserId.firstName}{" "}
                  {selectedTransaction.senderUserId.lastName}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">To</span>
                <span className="text-white font-medium">
                  {selectedTransaction.receiverUserId.firstName}{" "}
                  {selectedTransaction.receiverUserId.lastName}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">Date</span>
                <span className="text-white font-medium">
                  {formatDate(selectedTransaction.completedAt)}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">Status</span>
                <span
                  className={`capitalize font-medium text-[12px] px-3 py-1 rounded-full`}
                  style={{
                    background:
                      getStatusColor(selectedTransaction.status) + "20",
                    color: getStatusColor(selectedTransaction.status),
                  }}
                >
                  {selectedTransaction.status}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm">Reference</span>
                <span className="text-white font-medium text-[13px]">
                  {selectedTransaction.transactionReference}
                </span>
              </div>
              <div className="p-4 bg-[#334155] rounded-lg">
                <span className="text-slate-400 text-sm block mb-2">
                  Description
                </span>
                <span className="text-white text-sm">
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
