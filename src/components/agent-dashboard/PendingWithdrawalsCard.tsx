import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getAgentPendingWithdrawals,
  approveWithdrawal,
} from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";
import type { PendingWithdrawal } from "../../types/PendingWithdrawal";

interface OtpModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (otp: string) => void;
  details: PendingWithdrawal;
}

function WithdrawalOtpModal({
  open,
  onClose,
  onConfirm,
  details,
}: OtpModalProps) {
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
      showErrorToast(err?.message || "OTP verification failed");
    }
  };

  const userName = details.userId?.firstName
    ? `${details.userId.firstName} ${details.userId.lastName}`
    : details.companyId?.name || "Unknown";

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent">
      <div className="bg-[#22396a] rounded-xl p-8 min-w-[320px] max-w-[400px] w-[95vw] shadow-2xl flex flex-col gap-4">
        <div className="text-white font-bold text-2xl mb-1">
          OTP Verification
        </div>
        <div className="text-slate-300 text-sm mb-2">
          Please enter the OTP to serve the withdrawal for {userName}.
        </div>
        <div className="bg-[#181c2f] rounded-lg p-4 mb-2">
          <div className="text-white font-semibold text-base mb-2">
            Withdrawal Details
          </div>
          <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-300">
            <div>User Name</div>
            <div className="font-medium">{userName}</div>
            <div>Withdrawal amount</div>
            <div className="font-medium">
              {details.amount?.toLocaleString()} RWF
            </div>
            <div>Time requested</div>
            <div className="font-medium">
              {details.createdAt
                ? new Date(details.createdAt).toLocaleString()
                : "N/A"}
            </div>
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
            className="bg-blue-500 border-none text-white rounded-lg px-6 py-2 font-bold text-sm hover:bg-blue-600 transition-colors"
          >
            Verify & Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

const PendingWithdrawalsCard: React.FC = () => {
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [selected, setSelected] = useState<PendingWithdrawal | null>(null);

  // Fetch pending withdrawals (showing only first 5 for the card)
  const { data: withdrawalsData, refetch } = useQuery(
    ["agentPendingWithdrawalsCard"],
    () => getAgentPendingWithdrawals(1, 5),
    {
      refetchInterval: 30000, // Refresh every 30 seconds
    }
  );

  const pendingWithdrawals: PendingWithdrawal[] =
    withdrawalsData?.data?.data || [];

  const handleConfirmClick = async (withdrawal: PendingWithdrawal) => {
    try {
      // Generate OTP for withdrawal
      await generateOtp("withdrawal");
      setSelected(withdrawal);
      setOtpModalOpen(true);
    } catch (error: any) {
      console.error("Failed to generate OTP:", error);
      showErrorToast(error?.message || "Failed to generate OTP");
    }
  };

  const handleOtpModalClose = () => {
    setOtpModalOpen(false);
    setSelected(null);
  };

  const handleOtpModalConfirm = async (otp: string) => {
    if (!selected) return;

    try {
      await approveWithdrawal(selected._id, otp);
      showSuccessToast("Withdrawal approved successfully!");
      setOtpModalOpen(false);
      setSelected(null);
      refetch(); // Refresh the data
    } catch (error: any) {
      console.error("Failed to approve withdrawal:", error);
      showErrorToast(error?.message || "Failed to approve withdrawal");
    }
  };

  return (
    <>
      {selected && (
        <WithdrawalOtpModal
          open={otpModalOpen}
          onClose={handleOtpModalClose}
          onConfirm={handleOtpModalConfirm}
          details={selected}
        />
      )}
      <div className="bg-[#181c2f] rounded-2xl p-5 flex-1 min-w-0 w-full max-w-full">
        <div className="flex items-center justify-between mb-2">
          <span className="text-slate-400 font-semibold text-base">
            Pending withdrawals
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
              {pendingWithdrawals.map((withdrawal, i) => {
                const userName = withdrawal.userId?.firstName
                  ? `${withdrawal.userId.firstName} ${withdrawal.userId.lastName}`
                  : withdrawal.companyId?.name || "Unknown";

                return (
                  <tr key={withdrawal._id || i} className="text-white text-sm">
                    <td className="py-1">{userName}</td>
                    <td className="py-1">
                      {withdrawal.amount?.toLocaleString()} RWF
                    </td>
                    <td className="py-1">
                      <button
                        className="bg-blue-500 text-white rounded-lg px-4 py-1 font-semibold text-xs hover:bg-blue-600 transition-colors"
                        onClick={() => handleConfirmClick(withdrawal)}
                      >
                        Serve
                      </button>
                    </td>
                  </tr>
                );
              })}
              {pendingWithdrawals.length === 0 && (
                <tr>
                  <td colSpan={3} className="text-slate-400 text-center py-4">
                    No pending withdrawals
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

export default PendingWithdrawalsCard;
