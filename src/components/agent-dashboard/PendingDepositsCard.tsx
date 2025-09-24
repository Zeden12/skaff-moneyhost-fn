import React, { useState } from "react";
import type { PendingDeposit, OtpModalProps } from "../../types/PendingDeposit";

const initialPending: PendingDeposit[] = [
  {
    name: "John Doe",
    amount: "100,000 rwf",
    userId: "USR#1013",
    time: "June 25, 2025 – 11:42 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    name: "Jane Doe",
    amount: "120,000 rwf",
    userId: "USR#1014",
    time: "June 25, 2025 – 11:45 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    name: "Simon Loe",
    amount: "140,000 rwf",
    userId: "USR#1015",
    time: "June 25, 2025 – 11:50 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
  {
    name: "Devon Lane",
    amount: "80,000 rwf",
    userId: "USR#1016",
    time: "June 25, 2025 – 11:55 AM",
    agentBalance: 350000,
    afterBalance: 230000,
  },
];
function OtpModal({ open, onClose, onConfirm, details }: OtpModalProps) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (otp === "123456") {
      onConfirm();
      setOtp("");
      setError("");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-40">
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
            <div>Current Agent Balance</div>
            <div className="font-medium">
              {details.agentBalance?.toLocaleString()} rwf
            </div>
            <div>Agent Balance after deposit</div>
            <div className="font-medium">
              {details.afterBalance?.toLocaleString()} rwf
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
  const [pending, setPending] = useState(initialPending);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [selected, setSelected] = useState<PendingDeposit | null>(null);

  const handleConfirmClick = (row: PendingDeposit) => {
    setSelected(row);
    setOtpModalOpen(true);
  };

  const handleOtpModalClose = () => {
    setOtpModalOpen(false);
    setSelected(null);
  };

  const handleOtpModalConfirm = () => {
    setPending(pending.filter((row) => row !== selected));
    setOtpModalOpen(false);
    setSelected(null);
    alert("Deposit confirmed successfully!");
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
              {pending.map((row, i) => (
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
