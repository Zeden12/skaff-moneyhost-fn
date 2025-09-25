import React, { useState, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { User, Building, Eye, Check, X, Crown } from "lucide-react";
import { getAdminPendingWithdrawals, approveWithdrawalAdmin, rejectWithdrawalAdmin } from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { toast } from "sonner";
import WithdrawalApprovalModal from "../admin-common/WithdrawalApprovalModal";

interface PendingWithdrawal {
  _id: string;
  userId?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  companyId?: {
    _id: string;
    name: string;
    email: string;
  };
  agentUserId: string;
  agentName: string;
  agentEmail: string;
  agentBranch?: string;
  agentLocation?: string;
  amount: number;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
}

type TabType = "individuals" | "companies" | "vip";

interface PendingWithdrawalsTableProps {
  title?: string;
}

const PAGE_SIZE_OPTIONS = [5, 10, 20];

const PendingWithdrawalsTable: React.FC<PendingWithdrawalsTableProps> = ({
  title = "Pending Withdrawals",
}) => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<TabType>("individuals");
  const [currentPage, setCurrentPage] = useState<Record<TabType, number>>({
    individuals: 1,
    companies: 1,
    vip: 1,
  });
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[1]); // Default to 10
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<PendingWithdrawal | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [pendingToConfirm, setPendingToConfirm] = useState<PendingWithdrawal | null>(null);
  const [currentAction, setCurrentAction] = useState<"approve" | "reject" | null>(null);
  const [otpValue, setOtpValue] = useState("");
  const [otpError, setOtpError] = useState("");

  // Fetch pending withdrawals from API
  const { data: pendingRes, isLoading: pendingLoading, error: pendingError } = useQuery(
    ["adminPendingWithdrawals"],
    () => getAdminPendingWithdrawals(1, 100), // Fetch more to handle client-side pagination
    {
      onError: (error) => {
        console.error("Error fetching pending withdrawals:", error);
      },
      onSuccess: (data) => {
        console.log("API Response:", data);
        console.log("Nested data:", data?.data);
        console.log("Final data:", data?.data?.data);
      }
    }
  );

  // Safe access to pending data - handle nested structure
  const allPendingData = pendingRes?.data || [];

  // Filter data based on active tab
  const filteredData = useMemo(() => {
    switch (activeTab) {
      case "individuals":
        return allPendingData.filter((item: PendingWithdrawal) => item.userId);
      case "companies":
        return allPendingData.filter((item: PendingWithdrawal) => item.companyId);
      case "vip":
        return []; // Placeholder for future VIP requests
      default:
        return [];
    }
  }, [allPendingData, activeTab]);

  // Pagination logic for current tab
  const currentPageForTab = currentPage[activeTab];
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPageForTab - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPageForTab, pageSize]);

  // Tab configuration
  const tabs = [
    { 
      id: "individuals" as TabType, 
      label: "Individuals", 
      icon: <User size={18} />,
      count: allPendingData.filter((item: PendingWithdrawal) => item.userId).length
    },
    { 
      id: "companies" as TabType, 
      label: "Companies", 
      icon: <Building size={18} />,
      count: allPendingData.filter((item: PendingWithdrawal) => item.companyId).length
    },
    { 
      id: "vip" as TabType, 
      label: "VIP Requests", 
      icon: <Crown size={18} />,
      count: 0 // Placeholder
    },
  ];

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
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

  // Handle tab change
  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
  };

  // Handle page change for current tab
  const handlePageChange = (page: number) => {
    setCurrentPage(prev => ({
      ...prev,
      [activeTab]: page
    }));
  };

  // Handle page size change
  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    // Reset all pages to 1 when page size changes
    setCurrentPage({
      individuals: 1,
      companies: 1,
      vip: 1,
    });
  };

  // Modal handlers
  const handleViewDetails = (withdrawal: PendingWithdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setShowApprovalModal(true);
  };

  // Approve button handler
  const handleApprove = async (item: PendingWithdrawal) => {
    try {
      await generateOtp("withdrawal");
      setPendingToConfirm(item);
      setCurrentAction("approve");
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

  // Reject button handler
  const handleReject = async (item: PendingWithdrawal) => {
    try {
      await generateOtp("withdrawal");
      setPendingToConfirm(item);
      setCurrentAction("reject");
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

  // OTP confirmation handler
  const handleOtpConfirm = async (otp: string) => {
    if (!pendingToConfirm || !currentAction) return;
    
    try {
      await verifyOtp("withdrawal", otp);
      
      if (currentAction === "approve") {
        await approveWithdrawalAdmin(pendingToConfirm._id, otp);
        toast.success("Withdrawal approved successfully");
      } else {
        await rejectWithdrawalAdmin(pendingToConfirm._id, otp);
        toast.success("Withdrawal rejected successfully");
      }
      
      setOtpModalOpen(false);
      setOtpValue("");
      setOtpError("");
      setPendingToConfirm(null);
      setCurrentAction(null);
      queryClient.invalidateQueries(["adminPendingWithdrawals"]);
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        // @ts-expect-error needed
        setOtpError(err.response?.data?.message || "OTP verification failed");
      } else {
        setOtpError("OTP verification failed");
      }
    }
  };

  // Get type badge
  const getTypeBadge = (item: PendingWithdrawal) => {
    if (item.userId) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-400">
          <User size={12} />
          USER
        </span>
      );
    } else if (item.companyId) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-purple-500/20 text-purple-400">
          <Building size={12} />
          COMPANY
        </span>
      );
    }
    return null;
  };

  // Page size selector
  const pageSizeSelector = (
    <div className="flex items-center justify-end gap-2 my-4">
      <label htmlFor="page-size" className="text-slate-400 text-sm">
        Rows per page:
      </label>
      <select
        id="page-size"
        value={pageSize}
        onChange={(e) => handlePageSizeChange(Number(e.target.value))}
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
        onClick={() => handlePageChange(Math.max(1, currentPageForTab - 1))}
        disabled={currentPageForTab === 1}
        className={`px-3 sm:px-4 py-2 rounded-md font-semibold text-white text-sm ${
          currentPageForTab === 1 
            ? 'bg-slate-600 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
        }`}
      >
        Prev
      </button>
      
      <div className="flex gap-1 flex-wrap">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => handlePageChange(i + 1)}
            className={`px-2 sm:px-3 py-2 rounded-md font-medium text-sm ${
              currentPageForTab === i + 1
                ? 'bg-blue-500 text-white font-bold'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
            } cursor-pointer`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      
      <button
        onClick={() => handlePageChange(Math.min(totalPages, currentPageForTab + 1))}
        disabled={currentPageForTab === totalPages}
        className={`px-3 sm:px-4 py-2 rounded-md font-semibold text-white text-sm ${
          currentPageForTab === totalPages 
            ? 'bg-slate-600 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className="bg-slate-800 rounded-lg p-4 border border-slate-600">
      <h3 className="text-white text-lg font-semibold mb-4">{title}</h3>
      
      {/* Tab Navigation */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2 bg-slate-900 p-2 rounded-lg border border-slate-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-700"
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.count > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ml-1">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* VIP Tab Placeholder */}
      {activeTab === "vip" && (
        <div className="text-center py-12">
          {/* <Crown size={48} className="mx-auto text-yellow-500 mb-4" /> */}
          <h4 className="text-white text-lg font-semibold mb-2">VIP Requests</h4>
          {/* <p className="text-slate-400">VIP withdrawal requests will be available soon.</p> */}
        </div>
      )}

      {/* Main Content - only show for individuals and companies tabs */}
      {activeTab !== "vip" && (
        <>
          {pageSizeSelector}
          
          {/* Mobile-first responsive table */}
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Desktop Table */}
              <table className="w-full border-collapse hidden md:table">
                <thead>
                  <tr>
                    <th className="text-left p-3 border-b border-slate-600 text-slate-400 text-sm">
                      Type
                    </th>
                    <th className="text-left p-3 border-b border-slate-600 text-slate-400 text-sm">
                      Name
                    </th>
                    <th className="text-left p-3 border-b border-slate-600 text-slate-400 text-sm">
                      Email
                    </th>
                    <th className="text-left p-3 border-b border-slate-600 text-slate-400 text-sm">
                      Amount
                    </th>
                    <th className="text-left p-3 border-b border-slate-600 text-slate-400 text-sm">
                      Date
                    </th>
                    <th className="text-left p-3 border-b border-slate-600 text-slate-400 text-sm">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pendingLoading ? (
                    <tr>
                      <td colSpan={6} className="text-center p-4 text-slate-400">
                        Loading...
                      </td>
                    </tr>
                  ) : pendingError ? (
                    <tr>
                      <td colSpan={6} className="text-center p-4 text-red-400">
                        Error loading pending withdrawals
                      </td>
                    </tr>
                  ) : paginatedData.length > 0 ? (
                    paginatedData.map((item: PendingWithdrawal) => (
                      <tr key={item._id} className="hover:bg-slate-700">
                        <td className="p-3">
                          {getTypeBadge(item)}
                        </td>
                        <td className="p-3 text-white text-sm">
                          {item.userId
                            ? `${item.userId.firstName} ${item.userId.lastName}`
                            : item.companyId?.name}
                        </td>
                        <td className="p-3 text-white text-sm">
                          {item.userId?.email || item.companyId?.email}
                        </td>
                        <td className="p-3 text-white text-sm font-semibold">
                          {formatCurrency(item.amount)}
                        </td>
                        <td className="p-3 text-slate-400 text-sm">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApprove(item)}
                              className="bg-green-600 hover:bg-green-700 text-white border-none px-3 py-1.5 rounded-md cursor-pointer text-xs flex items-center gap-1"
                            >
                              <Check size={12} />
                              Approve
                            </button>
                            <button
                              onClick={() => handleReject(item)}
                              className="bg-red-600 hover:bg-red-700 text-white border-none px-3 py-1.5 rounded-md cursor-pointer text-xs flex items-center gap-1"
                            >
                              <X size={12} />
                              Reject
                            </button>
                            <button
                              onClick={() => handleViewDetails(item)}
                              className="bg-blue-600 hover:bg-blue-700 text-white border-none px-3 py-1.5 rounded-md cursor-pointer text-xs flex items-center gap-1"
                            >
                              <Eye size={12} />
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center p-4 text-slate-400">
                        No pending {activeTab} withdrawals
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Mobile Cards */}
              <div className="md:hidden grid grid-cols-1 gap-3">
                {pendingLoading ? (
                  <div className="text-center p-4 text-slate-400">Loading...</div>
                ) : pendingError ? (
                  <div className="text-center p-4 text-red-400">
                    Error loading pending withdrawals
                  </div>
                ) : paginatedData.length > 0 ? (
                  paginatedData.map((item: PendingWithdrawal) => (
                    <div key={item._id} className="bg-slate-700 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <div className="mb-2">
                            {getTypeBadge(item)}
                          </div>
                          <div className="text-white font-medium text-sm truncate mb-1">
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
                        {formatDate(item.createdAt)}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button
                          onClick={() => handleApprove(item)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none px-2 py-2 rounded-md cursor-pointer text-xs flex items-center justify-center gap-1"
                        >
                          <Check size={12} />
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(item)}
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white border-none px-2 py-2 rounded-md cursor-pointer text-xs flex items-center justify-center gap-1"
                        >
                          <X size={12} />
                          Reject
                        </button>
                        <button
                          onClick={() => handleViewDetails(item)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white border-none px-2 py-2 rounded-md cursor-pointer text-xs flex items-center justify-center gap-1"
                        >
                          <Eye size={12} />
                          View
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center p-4 text-slate-400">
                    No pending {activeTab} withdrawals
                  </div>
                )}
              </div>
            </div>
          </div>

          {paginatedData.length > 0 && pagination}
        </>
      )}

      {/* Withdrawal Details Modal */}
      {showApprovalModal && selectedWithdrawal && (
        <WithdrawalApprovalModal
          withdrawal={{
            ...selectedWithdrawal,
            id: selectedWithdrawal._id,
          }}
          onApprove={(withdrawalId) => {
            console.log("Withdrawal approved:", withdrawalId);
            queryClient.invalidateQueries(["adminPendingWithdrawals"]);
            setShowApprovalModal(false);
          }}
          onReject={(withdrawalId) => {
            console.log("Withdrawal rejected:", withdrawalId);
            queryClient.invalidateQueries(["adminPendingWithdrawals"]);
            setShowApprovalModal(false);
          }}
          onClose={() => setShowApprovalModal(false)}
        />
      )}

      {/* OTP Modal */}
      {otpModalOpen && pendingToConfirm && (
        <div className="fixed inset-0 w-full h-full bg-black bg-opacity-35 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-700 rounded-2xl p-6 sm:p-8 w-full max-w-sm sm:max-w-md shadow-2xl flex flex-col gap-4">
            <div className="text-white font-bold text-xl sm:text-2xl mb-1">
              OTP Verification
            </div>
            <div className="text-slate-300 text-sm mb-2">
              Please enter the OTP to {currentAction} the withdrawal for{" "}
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
                  {new Date(pendingToConfirm.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
            <div>
              <div className="text-slate-300 text-sm mb-2">
                Enter OTP:
              </div>
              <input
                type="text"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full rounded-lg bg-slate-700 text-white border border-slate-300 p-3 text-base text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {otpError && (
                <div className="text-red-400 text-xs mt-1">
                  {otpError}
                </div>
              )}
            </div>
            <div className="flex gap-4 justify-end">
              <button
                onClick={() => {
                  setOtpModalOpen(false);
                  setOtpError("");
                  setOtpValue("");
                  setPendingToConfirm(null);
                  setCurrentAction(null);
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
                className={`border-none text-white rounded-lg px-6 py-2 font-bold text-sm cursor-pointer ${
                  currentAction === "approve" 
                    ? "bg-green-600 hover:bg-green-700" 
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Verify & {currentAction === "approve" ? "Approve" : "Reject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingWithdrawalsTable;