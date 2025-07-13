import React, { useState } from "react";

//OTP implementation

type OtpModalProps = {
  onConfirm: (otp: string) => void;
  onClose: () => void;
  loading?: boolean;
  error?: string;
};

const OtpModal: React.FC<OtpModalProps> = ({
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
          minWidth: 340,
          color: "#fff",
          maxWidth: 400,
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
            color: "#60a5fa",
            textAlign: "center",
          }}
        >
          OTP Confirmation
        </h2>
        <p style={{ color: "#d1d5db", marginBottom: 18, textAlign: "center" }}>
          Enter the 6-digit code sent to your email to confirm this action.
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
              background: "#3b82f6",
              color: "#fff",
              fontWeight: 700,
              fontSize: 18,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: 8,
              letterSpacing: 1,
            }}
          >
            {loading ? "Verifying..." : "Confirm"}
          </button>
        </form>
      </div>
    </div>
  );
};

// Reusable Delete Confirmation Modal with OTP
export type DeleteConfirmationOtpModalProps = {
  entityName: string;
  onConfirm: (otp: string) => void;
  onClose: () => void;
  loading?: boolean;
  error?: string;
};

export const DeleteConfirmationOtpModal: React.FC<
  DeleteConfirmationOtpModalProps
> = ({ entityName, onConfirm, onClose, loading, error }) => {
  const [otp, setOtp] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(otp);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 2100,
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
          minWidth: 340,
          color: "#fff",
          maxWidth: 400,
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
            color: "#ef4444",
            textAlign: "center",
          }}
        >
          Delete {entityName}?
        </h2>
        <p style={{ color: "#d1d5db", marginBottom: 18, textAlign: "center" }}>
          Enter the 6-digit OTP sent to your email to confirm deletion.
          <br />
          <span style={{ color: "#ef4444", fontWeight: 600 }}>
            This action cannot be undone.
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
              background: "#ef4444",
              color: "#fff",
              fontWeight: 700,
              fontSize: 18,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: 8,
              letterSpacing: 1,
            }}
          >
            {loading ? "Verifying..." : `Delete ${entityName}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OtpModal;
export { OtpModal };
