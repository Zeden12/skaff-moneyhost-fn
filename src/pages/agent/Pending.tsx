import React, { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../../components/agent-dashboard/Sidebar";
import Header from "../../components/agent-dashboard/Header";
import PendingTable from "../../components/agent-pending/PendingTable";
import PendingFilters from "../../components/agent-pending/PendingFilters";
import { useQuery } from "@tanstack/react-query";
import { getAgentPendingDeposits, approveDeposit } from "../../api/deposit";
import {
  getAgentPendingWithdrawals,
  approveWithdrawal,
} from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { toast } from "sonner";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";

function WithdrawalOtpModal({ open, onClose, onConfirm, details }: any) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  if (!open) return null;
  const handleSubmit = async () => {
    if (!otp) {
      setError("Please enter the OTP.");
      return;
    }
    try {
      // verify withdrawal OTP
      await verifyOtp("withdrawal", otp);
      onConfirm(otp);
      setOtp("");
      setError("");
    } catch (err: any) {
      console.error("OTP verification failed:", err);
      showErrorToast(err);
    }
  };
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent">
      <div className="bg-[#22396a] rounded-xl p-8 min-w-[320px] max-w-[400px] w-[95vw] shadow-2xl flex flex-col gap-4">
        <div className="text-white font-bold text-2xl mb-1">
          OTP Verification
        </div>
        <div className="text-slate-300 text-sm mb-2">
          Please enter the OTP to serve the withdrawal for{" "}
          {details.user || details.name}.
        </div>
        <div className="bg-[#181c2f] rounded-lg p-4 mb-2">
          <div className="text-white font-semibold text-base mb-2">
            Withdrawal Details
          </div>
          <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-300">
            <div>User Name</div>
            <div className="font-medium">{details.user || details.name}</div>
            <div>User ID</div>
            <div className="font-medium">{details.userId}</div>
            <div>Withdrawal amount</div>
            <div className="font-medium">{details.amount}</div>
            <div>Time requested</div>
            <div className="font-medium">{details.time}</div>
            {/* <div>Current Agent Balance</div>
            <div className="font-medium">
              {details.agentBalance?.toLocaleString()} rwf
            </div>
            <div>Agent Balance after withdrawal</div>
            <div className="font-medium">
              {details.afterBalance?.toLocaleString()} rwf
            </div> */}
          </div>
        </div>
        <div className="text-slate-300 text-xs mb-1">Enter OTP:</div>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="w-full rounded-lg bg-[#22396a] text-white border border-slate-300 p-3 text-base text-center tracking-widest outline-none"
          maxLength={6}
        />
        {error && <div className="text-red-500 text-xs mt-1">{error}</div>}
        <div className="flex gap-4 justify-end mt-2">
          <button
            onClick={onClose}
            className="bg-transparent border border-slate-300 text-slate-300 rounded-lg px-6 py-2 font-semibold text-sm hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-indigo-500 border-none text-white rounded-lg px-6 py-2 font-bold text-sm hover:bg-indigo-600 transition-colors"
          >
            Verify & Serve
          </button>
        </div>
      </div>
    </div>
  );
}

function DepositOtpModal({ open, onClose, onConfirm, details }: any) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  if (!open) return null;
  const handleSubmit = async () => {
    if (!otp) {
      setError("Please enter the OTP.");
      return;
    }
    try {
      // verify OTP with backend
      await verifyOtp("general", otp);
      onConfirm(otp);
      setOtp("");
      setError("");
    } catch (err: any) {
      console.error("OTP verification failed:", err);
      showErrorToast(err);
    }
  };
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent">
      <div className="bg-[#22396a] rounded-xl p-8 min-w-[320px] max-w-[400px] w-[95vw] shadow-2xl flex flex-col gap-4">
        <div className="text-white font-bold text-2xl mb-1">
          OTP Verification
        </div>
        <div className="text-slate-300 text-sm mb-2">
          Please enter the OTP to confirm the deposit for{" "}
          {details.user || details.name}.
        </div>
        <div className="bg-[#181c2f] rounded-lg p-4 mb-2">
          <div className="text-white font-semibold text-base mb-2">
            Deposit Details
          </div>
          <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-300">
            <div>User Name</div>
            <div className="font-medium">{details.user || details.name}</div>
            <div>User ID</div>
            <div className="font-medium">{details.userId}</div>
            <div>Deposit amount</div>
            <div className="font-medium">{details.amount}</div>
            <div>Time requested</div>
            <div className="font-medium">{details.time}</div>
            {/* <div>Current Agent Balance</div>
            <div className="font-medium">
              {details.agentBalance?.toLocaleString()} rwf
            </div>
            <div>Agent Balance after deposit</div>
            <div className="font-medium">
              {details.afterBalance?.toLocaleString()} rwf
            </div> */}
          </div>
        </div>
        <div className="text-slate-300 text-xs mb-1">Enter OTP:</div>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="w-full rounded-lg bg-[#22396a] text-white border border-slate-300 p-3 text-base text-center tracking-widest outline-none"
          maxLength={6}
        />
        {error && <div className="text-red-500 text-xs mt-1">{error}</div>}
        <div className="flex gap-4 justify-end mt-2">
          <button
            onClick={onClose}
            className="bg-transparent border border-slate-300 text-slate-300 rounded-lg px-6 py-2 font-semibold text-sm hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-emerald-500 border-none text-white rounded-lg px-6 py-2 font-bold text-sm hover:bg-emerald-600 transition-colors"
          >
            Verify & Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

const Pending: React.FC = () => {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [page, setPage] = useState(1);
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [withdrawalModalOpen, setWithdrawalModalOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null); // NEW
  const rowsPerPage = 10;

  // Handle URL filter parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const filterParam = urlParams.get("filter");
    if (
      filterParam &&
      (filterParam === "Deposit" || filterParam === "Withdrawal")
    ) {
      setTypeFilter(filterParam);
    }
  }, [location.search]);

  // Fetch pending deposits and withdrawals
  const depositQuery = useQuery(
    ["agentPendingDeposits", page],
    () => getAgentPendingDeposits(page, rowsPerPage),
    { keepPreviousData: true }
  );
  const withdrawalQuery = useQuery(
    ["agentPendingWithdrawals", page],
    () => getAgentPendingWithdrawals(page, rowsPerPage),
    { keepPreviousData: true }
  );

  // Extract items from API responses
  const depositItems = depositQuery.data?.data.deposits || [];
  const withdrawalItems = withdrawalQuery.data?.data.data || [];

  const combinedData = [
    ...withdrawalItems.map((item: any) => ({
      user: item.userId?.firstName
        ? `${item.userId.firstName} ${item.userId.lastName}`
        : item.companyId?.name || "Unknown",
      amount: `${item.amount.toLocaleString()} rwf`,
      date: new Date(item.createdAt).toLocaleDateString(),
      userId: item.userId ? item.userId._id : item.companyId?._id,
      time: `${new Date(item.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })} – ${new Date(item.createdAt).toLocaleTimeString("en-US")}`,
      type: "Withdrawal",
      id: item._id,
    })),
    ...depositItems.map((item: any) => ({
      user: item.userId?.firstName
        ? `${item.userId.firstName} ${item.userId.lastName}`
        : item.companyId?.name || "Unknown",
      amount: `${item.amount.toLocaleString()} rwf`,
      date: new Date(item.createdAt).toLocaleDateString(),
      userId: item.userId ? item.userId._id : item.companyId?._id,
      time: `${new Date(item.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })} – ${new Date(item.createdAt).toLocaleTimeString("en-US")}`,
      type: "Deposit",
      id: item._id,
    })),
  ];

  // Filtering logic
  const filtered = useMemo(() => {
    return combinedData.filter((row) => {
      const matchesSearch = row.user
        .toLowerCase()
        .includes(search.toLowerCase());
      const afterStart = !dateRange.start || row.date >= dateRange.start;
      const beforeEnd = !dateRange.end || row.date <= dateRange.end;
      const matchesType = typeFilter ? row.type === typeFilter : true;
      return matchesSearch && afterStart && beforeEnd && matchesType;
    });
  }, [search, dateRange, typeFilter]);

  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  React.useEffect(() => {
    setPage(1);
  }, [search, dateRange]);

  // Serve pending transaction: generate OTP for deposits then open modal
  const handleServe = async (row: any) => {
    try {
      if (row.type === "Deposit") {
        // trigger OTP generation for deposit approval
        await generateOtp("general");
        showSuccessToast("Verification code sent for deposit confirmation");
        setSelected(row);
        setDepositModalOpen(true);
      } else {
        // trigger OTP generation for withdrawal approval
        await generateOtp("withdrawal");
        showSuccessToast("Verification code sent for withdrawal confirmation");
        setSelected(row);
        setWithdrawalModalOpen(true);
      }
    } catch (error: any) {
      console.error("Error generating OTP:", error);
      toast.error(error?.response?.data?.message || "Failed to generate OTP");
    }
  };
  const handleDepositModalClose = () => {
    setDepositModalOpen(false);
    setSelected(null);
  };
  const handleWithdrawalModalClose = () => {
    setWithdrawalModalOpen(false);
    setSelected(null);
  };
  // Approve deposit with OTP and refresh list
  const handleDepositModalConfirm = async (otp: string) => {
    try {
      await approveDeposit(selected.id, otp);
      // Refetch pending deposits
      await depositQuery.refetch();
      toast.success(`Deposit confirmed successfully for ${selected.user}!`);
    } catch (error: any) {
      console.error("Error approving deposit:", error);
      toast.error(
        error?.response?.data?.message || "Failed to confirm deposit"
      );
    } finally {
      setDepositModalOpen(false);
      setSelected(null);
    }
  };
  const handleWithdrawalModalConfirm = async (otp: string) => {
    try {
      await approveWithdrawal(selected.id, otp);
      await withdrawalQuery.refetch();
      toast.success(
        `Withdrawal served successfully for ${selected.user || selected.name}!`
      );
    } catch (error: any) {
      console.error("Error approving withdrawal:", error);
      toast.error(
        error?.response?.data?.message || "Failed to confirm withdrawal"
      );
    } finally {
      setWithdrawalModalOpen(false);
      setSelected(null);
    }
  };

  return (
    <>
      <DepositOtpModal
        open={depositModalOpen}
        onClose={handleDepositModalClose}
        onConfirm={handleDepositModalConfirm}
        details={selected || {}}
      />
      <WithdrawalOtpModal
        open={withdrawalModalOpen}
        onClose={handleWithdrawalModalClose}
        onConfirm={handleWithdrawalModalConfirm}
        details={selected || {}}
      />
      <div className="flex min-h-screen w-full bg-slate-900">
        <Sidebar />
        <main className="flex-1 flex flex-col min-h-screen transition-all duration-200 md:ml-[10px] md:pl-0 pl-0">
          <Header />
          <div className="w-full max-w-7xl mx-auto p-4 lg:p-6">
            <div className="flex flex-col gap-6">
              <h2 className="text-white text-2xl sm:text-3xl font-bold mb-8">
                Pending Transactions
              </h2>
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={() => setTypeFilter("Withdrawal")}
                  className={`px-4 py-2 rounded font-semibold text-base transition-colors duration-200 shadow-sm focus:outline-none ${
                    typeFilter === "Withdrawal"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-white"
                  }`}
                >
                  View Pending Withdrawals
                </button>
                <button
                  onClick={() => setTypeFilter("Deposit")}
                  className={`px-4 py-2 rounded font-semibold text-base transition-colors duration-200 shadow-sm focus:outline-none ${
                    typeFilter === "Deposit"
                      ? "bg-green-500 text-white"
                      : "bg-slate-800 text-white"
                  }`}
                >
                  View Pending Deposits
                </button>
                <button
                  onClick={() => setTypeFilter(null)}
                  className={`px-4 py-2 rounded font-semibold text-base transition-colors duration-200 shadow-sm focus:outline-none ${
                    !typeFilter
                      ? "bg-slate-700 text-white"
                      : "bg-slate-800 text-white"
                  }`}
                >
                  Show All
                </button>
              </div>
              <PendingFilters
                search={search}
                onSearchChange={setSearch}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
              <div className="overflow-x-auto w-full sm:w-auto">
                <div className="min-w-[350px] max-w-xs sm:max-w-full">
                  <PendingTable
                    data={paged}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    total={filtered.length}
                    onPageChange={setPage}
                    onServe={handleServe}
                    showTypeColumn={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Pending;
