import React, { useState } from "react";

interface SellRequestOtpModalProps {
  action: "approve" | "reject";
  requestId: string;
  userName: string;
  shareName: string;
  totalValue: number;
  onConfirm: (otp: string) => void;
  onClose: () => void;
  loading?: boolean;
  error?: string;
}

const SellRequestOtpModal: React.FC<SellRequestOtpModalProps> = ({
  action,
  requestId,
  userName,
  shareName,
  totalValue,
  onConfirm,
  onClose,
  loading,
  error,
}) => {
  const [otp, setOtp] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(otp);
  };

  const isApprove = action === "approve";
  const actionColor = isApprove ? "#10b981" : "#ef4444";
  const actionText = isApprove ? "Approve" : "Reject";

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 16,
          padding: 40,
          minWidth: 380,
          color: "#fff",
          maxWidth: 450,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 18,
            right: 24,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 26,
            cursor: "pointer",
          }}
        >
          &times;
        </button>

        <h2
          style={{
            fontSize: 24,
            fontWeight: 800,
            marginBottom: 18,
            color: actionColor,
            textAlign: "center",
          }}
        >
          {actionText} Sell Request
        </h2>

        <div
          style={{
            background: "#181c2f",
            borderRadius: 12,
            padding: 20,
            marginBottom: 24,
            width: "100%",
            border: "1px solid #334155",
          }}
        >
          <div style={{ marginBottom: 12 }}>
            <span style={{ color: "#94a3b8", fontSize: 14 }}>User: </span>
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
              {userName}
            </span>
          </div>
          <div style={{ marginBottom: 12 }}>
            <span style={{ color: "#94a3b8", fontSize: 14 }}>Share: </span>
            <span style={{ color: "#60a5fa", fontSize: 14, fontWeight: 600 }}>
              {shareName}
            </span>
          </div>
          <div>
            <span style={{ color: "#94a3b8", fontSize: 14 }}>Value: </span>
            <span style={{ color: "#f59e0b", fontSize: 14, fontWeight: 600 }}>
              ${totalValue.toLocaleString()}
            </span>
          </div>
        </div>

        <p style={{ color: "#d1d5db", marginBottom: 18, textAlign: "center" }}>
          Enter the 6-digit OTP sent to your email to confirm this action.
          <br />
          <span style={{ color: actionColor, fontWeight: 600 }}>
            This action will {isApprove ? "approve" : "reject"} the sell
            request.
          </span>
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <input
            type="text"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            placeholder="Enter OTP"
            style={{
              width: 180,
              padding: 12,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 20,
              letterSpacing: 6,
              textAlign: "center",
            }}
            inputMode="numeric"
            pattern="[0-9]{6}"
            required
            autoFocus
          />
          {error && (
            <div style={{ color: "#ef4444", fontWeight: 600, fontSize: 15 }}>
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: 180,
              padding: "12px 0",
              borderRadius: 8,
              background: actionColor,
              color: "#fff",
              fontWeight: 700,
              fontSize: 18,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: 8,
              letterSpacing: 1,
            }}
          >
            {loading ? "Verifying..." : actionText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SellRequestOtpModal;
