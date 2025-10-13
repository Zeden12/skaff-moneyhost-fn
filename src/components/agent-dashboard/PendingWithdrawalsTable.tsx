import React, { useState } from "react";

const initialPending = [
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

function OtpModal({ open, onClose, onConfirm, details }: any) {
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
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-transparent px-3">
      <div className="bg-[#22396a] rounded-xl p-6 sm:p-8 w-full max-w-md shadow-2xl flex flex-col gap-4">
        <div className="text-white font-bold text-xl sm:text-2xl">
          OTP Verification
        </div>
        <div className="text-slate-300 text-sm">
          Please enter the OTP to serve the withdrawal for{" "}
          <span className="font-semibold">{details.name}</span>.
        </div>
        <div className="bg-[#181c2f] rounded-lg p-4 overflow-auto">
          <div className="text-white font-semibold text-base mb-2">
            Withdrawal Details
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-3 text-sm text-slate-300">
            <div>User Name</div>
            <div className="font-medium break-words">{details.name}</div>
            <div>User ID</div>
            <div className="font-medium">{details.userId}</div>
            <div>Withdrawal amount</div>
            <div className="font-medium">{details.amount}</div>
            <div>Time requested</div>
            <div className="font-medium">{details.time}</div>
            {/* <div>Current Agent Balance</div>
            <div className="font-medium">{details.agentBalance?.toLocaleString()} rwf</div>
            <div>Agent Balance after withdrawal</div>
            <div className="font-medium">{details.afterBalance?.toLocaleString()} rwf</div> */}
          </div>
        </div>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="w-full rounded-lg bg-[#22396a] text-white border border-slate-300 p-3 text-base text-center tracking-widest outline-none"
          maxLength={6}
        />
        {error && <div className="text-red-500 text-xs">{error}</div>}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <button
            onClick={onClose}
            className="bg-transparent border border-slate-300 text-slate-300 rounded-lg px-6 py-2 font-semibold text-sm hover:bg-slate-800 transition-colors w-full sm:w-auto"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-indigo-500 text-white rounded-lg px-6 py-2 font-bold text-sm hover:bg-indigo-600 transition-colors w-full sm:w-auto"
          >
            Verify & Serve
          </button>
        </div>
      </div>
    </div>
  );
}

const PendingWithdrawalsTable: React.FC = () => {
  const [pending, setPending] = useState(initialPending);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const handleServeClick = (row: any) => {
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
    alert("Withdrawal served successfully!");
  };

  return (
    <>
      <OtpModal
        open={otpModalOpen}
        onClose={handleOtpModalClose}
        onConfirm={handleOtpModalConfirm}
        details={selected || {}}
      />
      <div className="bg-[#181c2f] rounded-2xl p-4 sm:p-5 flex-1 w-full max-w-full lg:w-[70vw] xl:w-[60vw] 2xl:w-[50vw]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <span className="text-slate-400 font-semibold text-sm sm:text-base">
            Pending withdrawals
          </span>
          <button className="text-indigo-400 font-semibold hover:underline text-xs sm:text-sm">
            View all pending
          </button>
        </div>

        {/* horizontal scroll only below md */}
        <div className="overflow-x-auto md:overflow-x-visible">
          <table className="w-full border-collapse min-w-[340px]">
            <thead>
              <tr className="text-slate-400 text-xs sm:text-sm text-left">
                <th className="py-2">Name</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((row, i) => (
                <tr
                  key={i}
                  className="text-white text-xs sm:text-sm border-t border-slate-700"
                >
                  <td className="py-2">{row.name}</td>
                  <td className="py-2">{row.amount}</td>
                  <td className="py-2">
                    <button
                      className="bg-indigo-500 text-white rounded-lg px-3 sm:px-4 py-1 font-semibold text-xs hover:bg-indigo-600 transition-colors"
                      onClick={() => handleServeClick(row)}
                    >
                      Serve
                    </button>
                  </td>
                </tr>
              ))}
              {pending.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="text-slate-400 text-center py-4 text-sm"
                  >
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

export default PendingWithdrawalsTable;
