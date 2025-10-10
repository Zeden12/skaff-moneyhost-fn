import React, { useState, useEffect } from "react";
import { Eye, Download, Calendar, DollarSign, User, ArrowDownLeft, ArrowUpRight, History } from "lucide-react";
import { TableColumn, TableAction } from "../../types/Table";
import { getUserTransactions } from "../../api/userTransactions";
import { getCurrentUser } from "../../api/auth";
import { getUserPendingDeposits } from "../../api/deposit";
import { getUserPendingWithdrawals } from "../../api/withdrawal";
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

// New tab type
type TabType = "deposits" | "withdrawals" | "transactions";

interface PendingDeposit {
  id: string;
  amount: number;
  status: "pending" | "approved" | "rejected";
  agentName: string;
  agentPhone: string;
  reference: string;
  createdAt: string;
  approvedAt?: string;
}

interface PendingWithdrawal {
  id: string;
  amount: number;
  status: "pending" | "admin_approved" | "completed" | "rejected";
  agentName: string;
  agentPhone: string;
  reference: string;
  createdAt: string;
  adminApprovedAt?: string;
  agentApprovedAt?: string;
  completedAt?: string;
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
  
  // Tab state management
  const [activeTab, setActiveTab] = useState<TabType>("transactions");
  
  // Pagination per tab
  const [currentPage, setCurrentPage] = useState<Record<TabType, number>>({
    deposits: 1,
    withdrawals: 1,
    transactions: page
  });
  
  // Loading states per tab
  const [loadingStates, setLoadingStates] = useState<Record<TabType, boolean>>({
    deposits: false,
    withdrawals: false,
    transactions: false
  });
  
  // Data states - will be loaded from APIs
  const [pendingDeposits, setPendingDeposits] = useState<PendingDeposit[]>([]);
  const [pendingWithdrawals, setPendingWithdrawals] = useState<PendingWithdrawal[]>([]);
  
  // Total counts for pagination
  const [totalCounts, setTotalCounts] = useState<Record<TabType, number>>({
    deposits: 0,
    withdrawals: 0,
    transactions: 0
  });
  
  // Existing transaction state
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState<string | undefined>(currentUserId);

  // Tab configuration
  const tabs = [
    { 
      id: "deposits" as TabType, 
      label: "Pending Deposits", 
      icon: <ArrowDownLeft size={18} />,
      count: totalCounts.deposits
    },
    { 
      id: "withdrawals" as TabType, 
      label: "Pending Withdrawals", 
      icon: <ArrowUpRight size={18} />,
      count: totalCounts.withdrawals
    },
    { 
      id: "transactions" as TabType, 
      label: "Transaction History", 
      icon: <History size={18} />,
      count: safeTotal // Use total from props for transactions
    }
  ];

  // Handle tab change
  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
  };

  // Handle page change for current tab
  const handlePageChange = (newPage: number) => {
    setCurrentPage(prev => ({
      ...prev,
      [activeTab]: newPage
    }));
    
    // Also update parent component's page if on transactions tab
    if (activeTab === "transactions") {
      onPageChange(newPage);
    }
    
    // Refetch data for the new page with the new page number
    if (activeTab === "deposits") {
      fetchPendingDeposits(newPage);
    } else if (activeTab === "withdrawals") {
      fetchPendingWithdrawals(newPage);
    }
  };

  // Get current page for active tab
  const currentPageForTab = currentPage[activeTab];

  // Data fetching functions
  const fetchPendingDeposits = async (page?: number) => {
    try {
      setLoadingStates(prev => ({ ...prev, deposits: true }));
      const pageToUse = page || currentPage.deposits;
      const response = await getUserPendingDeposits(pageToUse, pageSize);
      if (response.success && response.data) {
        const deposits = response.data.deposits.map((deposit: any) => ({
          id: deposit._id,
          amount: deposit.amount,
          status: deposit.status,
          agentName: deposit.agentUserId ? `${deposit.agentUserId.firstName || ''} ${deposit.agentUserId.lastName || ''}`.trim() : "N/A",
          agentPhone: deposit.agentUserId?.phone || "N/A",
          reference: deposit._id,
          createdAt: deposit.createdAt,
          approvedAt: deposit.approvedAt
        }));
        setPendingDeposits(deposits);
        setTotalCounts(prev => ({ ...prev, deposits: response.data.total || 0 }));
      }
    } catch (error) {
      console.error('Error fetching pending deposits:', error);
      setPendingDeposits([]);
      setTotalCounts(prev => ({ ...prev, deposits: 0 }));
    } finally {
      setLoadingStates(prev => ({ ...prev, deposits: false }));
    }
  };

  const fetchPendingWithdrawals = async (page?: number) => {
    try {
      setLoadingStates(prev => ({ ...prev, withdrawals: true }));
      const pageToUse = page || currentPage.withdrawals;
      const response = await getUserPendingWithdrawals(pageToUse, pageSize);
      if (response.success && response.data) {
        const withdrawals = response.data.withdrawals.map((withdrawal: any) => ({
          id: withdrawal._id,
          amount: withdrawal.amount,
          status: withdrawal.status,
          agentName: withdrawal.agentUserId ? `${withdrawal.agentUserId.firstName || ''} ${withdrawal.agentUserId.lastName || ''}`.trim() : "N/A",
          agentPhone: withdrawal.agentUserId?.phone || "N/A",
          reference: withdrawal._id,
          createdAt: withdrawal.createdAt,
          approvedAt: withdrawal.approvedAt
        }));
        setPendingWithdrawals(withdrawals);
        setTotalCounts(prev => ({ ...prev, withdrawals: response.data.total || 0 }));
      }
    } catch (error) {
      console.error('Error fetching pending withdrawals:', error);
      setPendingWithdrawals([]);
      setTotalCounts(prev => ({ ...prev, withdrawals: 0 }));
    } finally {
      setLoadingStates(prev => ({ ...prev, withdrawals: false }));
    }
  };

  // Data fetching effect
  useEffect(() => {
    if (activeTab === "deposits") {
      fetchPendingDeposits();
    } else if (activeTab === "withdrawals") {
      fetchPendingWithdrawals();
    }
  }, [activeTab, pageSize]);

  // Data filtering and pagination logic
  const getFilteredData = () => {
    switch (activeTab) {
      case "deposits":
        return pendingDeposits;
      case "withdrawals": 
        return pendingWithdrawals;
      case "transactions":
      default:
        return transactions;
    }
  };

  const getPaginatedData = () => {
    const filteredData = getFilteredData();
    
    // For deposits and withdrawals, data is already paginated on the server
    if (activeTab === "deposits" || activeTab === "withdrawals") {
      return filteredData;
    }
    
    // For transactions, do client-side pagination
    const startIndex = (currentPageForTab - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredData.slice(startIndex, endIndex);
  };

  const getTotalCount = () => {
    switch (activeTab) {
      case "deposits":
        return totalCounts.deposits;
      case "withdrawals":
        return totalCounts.withdrawals; 
      case "transactions":
      default:
        return safeTotal;
    }
  };

  const getTotalPages = () => {
    return Math.ceil(getTotalCount() / pageSize);
  };

  // Update pagination display data
  const totalForActiveTab = getTotalCount();
  const totalPagesForTab = getTotalPages();

  // Status badge component
  const StatusBadge = ({ status, type }: { status: string; type: 'deposit' | 'withdrawal' }) => {
    const getStatusConfig = () => {
      if (type === 'deposit') {
        switch (status) {
          case 'pending':
            return { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pending' };
          case 'approved': 
            return { bg: 'bg-green-100', text: 'text-green-800', label: 'Approved' };
          case 'rejected':
            return { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' };
          default:
            return { bg: 'bg-gray-100', text: 'text-gray-800', label: status };
        }
      } else {
        switch (status) {
          case 'pending':
            return { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pending' };
          case 'admin_approved':
            return { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Admin Approved' };
          case 'completed':
            return { bg: 'bg-green-100', text: 'text-green-800', label: 'Completed' };
          case 'rejected':
            return { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' };
          default:
            return { bg: 'bg-gray-100', text: 'text-gray-800', label: status };
        }
      }
    };

    const config = getStatusConfig();
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  // Deposit columns
  const depositColumns: TableColumn<PendingDeposit>[] = [
    {
      key: "createdAt",
      label: "Date",
      align: "left",
      render: (_value: React.ReactNode, deposit: PendingDeposit) => (
        <div>
          <div className="text-sm">
            {new Date(deposit.createdAt).toLocaleDateString()}
          </div>
          <div className="text-xs text-gray-500">
            {new Date(deposit.createdAt).toLocaleTimeString()}
          </div>
        </div>
      )
    },
    {
      key: "amount",
      label: "Amount",
      align: "left",
      render: (_value: React.ReactNode, deposit: PendingDeposit) => (
        <span className="font-semibold text-green-600">
          RWF {deposit.amount.toLocaleString()}
        </span>
      )
    },
    {
      key: "agentName",
      label: "Agent Details",
      align: "left",
      render: (_: React.ReactNode, deposit: PendingDeposit) => (
        <div>
          <div className="text-sm font-medium">{deposit.agentName}</div>
          <div className="text-xs text-gray-500">{deposit.agentPhone}</div>
        </div>
      )
    },
    {
      key: "status",
      label: "Status",
      align: "left",
      render: (_: React.ReactNode, deposit: PendingDeposit) => (
        <StatusBadge status={deposit.status} type="deposit" />
      )
    }
  ];

  // Withdrawal columns  
  const withdrawalColumns: TableColumn<PendingWithdrawal>[] = [
    {
      key: "createdAt",
      label: "Date",
      align: "left",
      render: (_value: React.ReactNode, withdrawal: PendingWithdrawal) => (
        <div>
          <div className="text-sm">
            {new Date(withdrawal.createdAt).toLocaleDateString()}
          </div>
          <div className="text-xs text-gray-500">
            {new Date(withdrawal.createdAt).toLocaleTimeString()}
          </div>
        </div>
      )
    },
    {
      key: "amount",
      label: "Amount",
      align: "left", 
      render: (_value: React.ReactNode, withdrawal: PendingWithdrawal) => (
        <span className="font-semibold text-red-600">
          RWF {withdrawal.amount.toLocaleString()}
        </span>
      )
    },
    {
      key: "agentName",
      label: "Agent Details",
      align: "left",
      render: (_: React.ReactNode, withdrawal: PendingWithdrawal) => (
        <div>
          <div className="text-sm font-medium">{withdrawal.agentName}</div>
          <div className="text-xs text-gray-500">{withdrawal.agentPhone}</div>
        </div>
      )
    },
    {
      key: "status", 
      label: "Status",
      align: "left",
      render: (_: React.ReactNode, withdrawal: PendingWithdrawal) => (
        <StatusBadge status={withdrawal.status} type="withdrawal" />
      )
    }
  ];

  useEffect(() => {
    const fetchUserAndTransactions = async () => {
      try {
        setLoading(true);
        setLoadingStates(prev => ({ ...prev, transactions: true }));
        // Get current user
        const user = await getCurrentUser();
        setUserId(user?.id);
        // Get transactions
        const data = await getUserTransactions();
        setTransactions(data);
        setTotalCounts(prev => ({ ...prev, transactions: data.length }));
      } catch (err) {
        setError("Failed to fetch transactions or user");
        console.error("Error fetching transactions or user:", err);
        setTotalCounts(prev => ({ ...prev, transactions: 0 }));
      } finally {
        setLoading(false);
        setLoadingStates(prev => ({ ...prev, transactions: false }));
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

  // Get paginated data for current tab
  const paginatedData = activeTab === "transactions" ? paginatedTransactions : getPaginatedData();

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
        {prefix}RWF {amount.toLocaleString()}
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

  // Tab Navigation Component
  const TabNavigation = () => (
    <div className="border-b border-gray-200 mb-6">
      <nav className="-mb-px flex space-x-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center gap-2 ${
              activeTab === tab.id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count > 0 && (
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                activeTab === tab.id
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );

  const columns: TableColumn<Transaction>[] = [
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
      align: "left",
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
      key: "status",
      label: "Status",
      align: "left",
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
      <div className="space-y-6">
        <TabNavigation />
        
        {activeTab === "transactions" && (
          <TailwindTable
            title={getTitle()}
            columns={columns}
            data={paginatedTransactions}
            actions={actions}
            emptyMessage={loadingStates.transactions ? "Loading transactions..." : "No transactions found"}
            showSearch={true}
            searchPlaceholder="Search transactions..."
            compact={true}
          />
        )}
        
        {activeTab === "deposits" && (
          <TailwindTable
            title="Pending Deposits"
            columns={depositColumns}
            data={paginatedData as PendingDeposit[]}
            emptyMessage={loadingStates.deposits ? "Loading deposits..." : "No pending deposits found"}
            showSearch={true}
            searchPlaceholder="Search deposits..."
            compact={true}
          />
        )}
        
        {activeTab === "withdrawals" && (
          <TailwindTable
            title="Pending Withdrawals"
            columns={withdrawalColumns}
            data={paginatedData as PendingWithdrawal[]}
            emptyMessage={loadingStates.withdrawals ? "Loading withdrawals..." : "No pending withdrawals found"}
            showSearch={true}
            searchPlaceholder="Search withdrawals..."
            compact={true}
          />
        )}
      </div>
      
      {(activeTab === "transactions" || activeTab === "deposits" || activeTab === "withdrawals") && totalForActiveTab > 0 && (
        <div className="flex items-center gap-3 mt-6 justify-end">
          <span className="text-slate-400 text-[15px]">
            {activeTab === "transactions" ? (
              <>Displaying {(currentPageForTab - 1) * pageSize + 1}-
              {Math.min(currentPageForTab * pageSize, totalForActiveTab)} of {totalForActiveTab}</>
            ) : (
              <>Displaying {(currentPageForTab - 1) * pageSize + 1}-
              {Math.min((currentPageForTab - 1) * pageSize + getPaginatedData().length, totalForActiveTab)} of {totalForActiveTab}</>
            )}
          </span>
          <button
            onClick={() => handlePageChange(currentPageForTab - 1)}
            disabled={currentPageForTab === 1}
            className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
              currentPageForTab === 1
                ? "text-slate-500 cursor-not-allowed"
                : "text-white cursor-pointer"
            }`}
          >
            &#60;
          </button>
          <button
            onClick={() => handlePageChange(currentPageForTab + 1)}
            disabled={currentPageForTab >= totalPagesForTab}
            className={`bg-[#23263a] border-none rounded-lg px-4 py-1.5 text-lg transition-colors ${
              currentPageForTab >= totalPagesForTab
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
      )}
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
                  RWF {selectedTransaction.amount.toLocaleString()}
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
