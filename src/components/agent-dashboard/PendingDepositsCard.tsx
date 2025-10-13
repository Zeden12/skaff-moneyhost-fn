import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAgentPendingDeposits, approveDeposit } from "../../api/deposit";
import { generateOtp, verifyOtp } from "../../api/otp";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";
import type { PendingDeposit, OtpModalProps } from "../../types/PendingDeposit";
function OtpModal({ open, onClose, onConfirm, details }: OtpModalProps) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async () => {
    if (!otp) {
      setError("Please enter the OTP.");
      return;
    }
    try {
      // verify deposit OTP
      await verifyOtp("general", otp);
      onConfirm(otp);
      setOtp("");
      setError("");
    } catch (err: any) {
      console.error("OTP verification failed:", err);
      setError(err?.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent">
      <div className="bg-[#22396a] rounded-xl p-8 min-w-[320px] max-w-[400px] w-[95vw] shadow-2xl flex flex-col gap-4">
        <div className="text-white font-bold text-2xl mb-1">
          OTP Verification
        </div>
        <div className="text-slate-300 text-sm mb-2">
          Please enter the OTP to confirm the deposit for {details.name}.
        </div>
        <div className="bg-[#181c2f] rounded-lg p-4 mb-2">
          <div className="text-white font-semibold text-base mb-2">
            Deposit Details
          </div>
          <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-300">
            <div>User Name</div>
            <div className="font-medium">{details.name}</div>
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
        <div>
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
        </div>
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

const PendingDepositsCard: React.FC = () => {
  // Fetch real data from API
  const { data: depositsData, refetch } = useQuery(
    ["agentPendingDepositsCard"],
    () => getAgentPendingDeposits(1, 5), // Limit to 5 as requested
    {
      refetchInterval: 30000, // Refresh every 30 seconds
    }
  );

  // Convert API data to format expected by the UI
  const pending = (depositsData?.data?.deposits || []).map((deposit: any) => ({
    id: deposit._id,
    name: deposit.userId?.firstName
      ? `${deposit.userId.firstName} ${deposit.userId.lastName}`
      : deposit.companyId?.name || "Unknown",
    amount: `${deposit.amount?.toLocaleString()} RWF`,
    userId: deposit.userId?._id || deposit.companyId?._id || "N/A",
    time: deposit.createdAt
      ? new Date(deposit.createdAt).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }) +
        " – " +
        new Date(deposit.createdAt).toLocaleTimeString("en-US")
      : "N/A",
    agentBalance: 0, // This would need to come from agent balance API
    afterBalance: 0, // This would need to be calculated
  }));

  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [selected, setSelected] = useState<PendingDeposit | null>(null);

  const handleConfirmClick = async (row: PendingDeposit) => {
    try {
      // Generate OTP for deposit approval
      await generateOtp("general");
      showSuccessToast("Verification code sent for deposit confirmation");
      setSelected(row);
      setOtpModalOpen(true);
    } catch (error: any) {
      console.error("Failed to generate OTP:", error);
      showErrorToast(
        error?.response?.data?.message || "Failed to generate OTP"
      );
    }
  };

  const handleOtpModalClose = () => {
    setOtpModalOpen(false);
    setSelected(null);
  };

  const handleOtpModalConfirm = async (otp: string) => {
    if (!selected || !selected.id) return;

    try {
      await approveDeposit(selected.id, otp);
      await refetch(); // Refresh the deposits list
      showSuccessToast(`Deposit confirmed successfully for ${selected.name}!`);
    } catch (error: any) {
      console.error("Error approving deposit:", error);
      showErrorToast(
        error?.response?.data?.message || "Failed to confirm deposit"
      );
    } finally {
      setOtpModalOpen(false);
      setSelected(null);
    }
  };

  return (
    <>
      {selected && (
        <OtpModal
          open={otpModalOpen}
          onClose={handleOtpModalClose}
          onConfirm={handleOtpModalConfirm}
          details={selected}
        />
      )}
      <div className="bg-[#181c2f] rounded-2xl p-5 flex-1 min-w-0 w-full max-w-full">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 font-semibold text-base">
            Pending deposits
          </span>
          <button className="text-indigo-400 bg-transparent border-none font-semibold cursor-pointer hover:underline text-sm">
            View all pending
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[340px]">
            <thead>
              <tr className="text-slate-400 text-xs text-left">
                <th className="py-1">Name</th>
                <th className="py-1">Amount</th>
                <th className="py-1">Action</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((row: PendingDeposit, i: number) => (
                <tr key={i} className="text-white text-sm">
                  <td className="py-1">{row.name}</td>
                  <td className="py-1">{row.amount}</td>
                  <td className="py-1">
                    <button
                      className="bg-emerald-500 text-white rounded-lg px-4 py-1 font-semibold text-xs hover:bg-emerald-600 transition-colors"
                      onClick={() => handleConfirmClick(row)}
                    >
                      Confirm
                    </button>
                  </td>
                </tr>
              ))}
              {pending.length === 0 && (
                <tr>
                  <td colSpan={3} className="text-slate-400 text-center py-4">
                    No pending deposits
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default PendingDepositsCard;
