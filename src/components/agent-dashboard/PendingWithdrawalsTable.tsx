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
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.35)",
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
          Please enter the OTP to serve the withdrawal for {details.name}.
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
            <div>User Name</div>
            <div style={{ fontWeight: 500 }}>{details.name}</div>
            <div>User ID</div>
            <div style={{ fontWeight: 500 }}>{details.userId}</div>
            <div>Withdrawal amount</div>
            <div style={{ fontWeight: 500 }}>{details.amount}</div>
            <div>Time requested</div>
            <div style={{ fontWeight: 500 }}>{details.time}</div>
            <div>Current Agent Balance</div>
            <div style={{ fontWeight: 500 }}>
              {details.agentBalance.toLocaleString()} rwf
            </div>
            <div>Agent Balance after withdrawal</div>
            <div style={{ fontWeight: 500 }}>
              {details.afterBalance.toLocaleString()} rwf
            </div>
          </div>
        </div>
        <div>
          <div style={{ color: "#cbd5e1", fontSize: 13, marginBottom: 6 }}>
            Enter OTP:
          </div>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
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
            maxLength={6}
          />
          {error && (
            <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>
              {error}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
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
            onClick={handleSubmit}
            style={{
              background: "#6366f1",
              border: "none",
              color: "#fff",
              borderRadius: 8,
              padding: "8px 24px",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
            }}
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
      <div
        style={{
          background: "#181c2f",
          borderRadius: 16,
          padding: 20,
          flex: 1,
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <span style={{ color: "#94a3b8", fontWeight: 600, fontSize: 15 }}>
            Pending withdrawals
          </span>
          <button
            style={{
              color: "#6366f1",
              background: "none",
              border: "none",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            View all pending
          </button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#94a3b8", fontSize: 13, textAlign: "left" }}>
                <th style={{ padding: "6px 0" }}>Name</th>
                <th style={{ padding: "6px 0" }}>Amount</th>
                <th style={{ padding: "6px 0" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((row, i) => (
                <tr key={i} style={{ color: "#fff", fontSize: 15 }}>
                  <td style={{ padding: "6px 0" }}>{row.name}</td>
                  <td style={{ padding: "6px 0" }}>{row.amount}</td>
                  <td style={{ padding: "6px 0" }}>
                    <button
                      style={{
                        background: "#6366f1",
                        color: "#fff",
                        border: "none",
                        borderRadius: 8,
                        padding: "6px 16px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: 14,
                      }}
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
                    style={{
                      color: "#94a3b8",
                      textAlign: "center",
                      padding: 16,
                    }}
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
