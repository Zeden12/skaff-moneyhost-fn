import React, { useState } from "react";

//OTP implementation

type OtpModalProps = {
  onConfirm: (otp: string) => void;
  onClose: () => void;
  loading?: boolean;
  error?: string;
  title?: string;
  message?: string;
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
        background: "rgba(0,0,0,0.1)",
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
            fontSize: 20,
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

// Delete Confirmation Modal with Reason and OTP
export type DeleteWithReasonOtpModalProps = {
  entityName: string;
  onConfirm: (reason: string, otp: string) => void;
  onClose: () => void;
  loading?: boolean;
  error?: string;
};

export const DeleteWithReasonOtpModal: React.FC<
  DeleteWithReasonOtpModalProps
> = ({ entityName, onConfirm, onClose, loading, error }) => {
  const [step, setStep] = React.useState<"reason" | "otp">("reason");
  const [reason, setReason] = React.useState("");
  const [otp, setOtp] = React.useState("");

  const handleReasonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.trim()) {
      setStep("otp");
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(reason, otp);
  };

  const handleBack = () => {
    setStep("reason");
    setOtp("");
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
          minWidth: 400,
          color: "#fff",
          maxWidth: 500,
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

        {step === "reason" ? (
          <>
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
            <p
              style={{
                color: "#d1d5db",
                marginBottom: 24,
                textAlign: "center",
              }}
            >
              Please provide a reason for deleting this{" "}
              {entityName.toLowerCase()}.
              <br />
              <span style={{ color: "#ef4444", fontWeight: 600 }}>
                This action cannot be undone.
              </span>
            </p>
            <form
              onSubmit={handleReasonSubmit}
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason for deletion..."
                required
                style={{
                  width: "100%",
                  height: 100,
                  padding: 12,
                  borderRadius: 8,
                  border: "1.5px solid #334155",
                  background: "#1e293b",
                  color: "#fff",
                  fontSize: 14,
                  resize: "vertical",
                  minHeight: 80,
                  maxHeight: 150,
                }}
              />
              <div
                style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
              >
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: "12px 24px",
                    borderRadius: 8,
                    border: "1px solid #6b7280",
                    background: "transparent",
                    color: "#d1d5db",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!reason.trim() || loading}
                  style={{
                    padding: "12px 24px",
                    borderRadius: 8,
                    border: "none",
                    background: reason.trim() ? "#ef4444" : "#6b7280",
                    color: "#fff",
                    cursor: reason.trim() ? "pointer" : "not-allowed",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  Continue
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <h2
              style={{
                fontSize: 24,
                fontWeight: 800,
                marginBottom: 18,
                color: "#ef4444",
                textAlign: "center",
              }}
            >
              Confirm Deletion
            </h2>
            <p
              style={{
                color: "#d1d5db",
                marginBottom: 18,
                textAlign: "center",
              }}
            >
              Enter the 6-digit OTP sent to your email to confirm deletion.
            </p>
            <div
              style={{
                background: "#1e293b",
                padding: 16,
                borderRadius: 8,
                marginBottom: 20,
                width: "100%",
              }}
            >
              <p style={{ color: "#9ca3af", fontSize: 12, marginBottom: 8 }}>
                Reason:
              </p>
              <p style={{ color: "#fff", fontSize: 14 }}>{reason}</p>
            </div>
            <form
              onSubmit={handleOtpSubmit}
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
                maxLength={6}
                style={{
                  width: 180,
                  padding: 12,
                  borderRadius: 8,
                  border: "1.5px solid #334155",
                  background: "#1e293b",
                  color: "#fff",
                  fontSize: 18,
                  textAlign: "center",
                  letterSpacing: 4,
                }}
              />
              {error && (
                <p
                  style={{
                    color: "#ef4444",
                    fontSize: 14,
                    textAlign: "center",
                  }}
                >
                  {error}
                </p>
              )}
              <div style={{ display: "flex", gap: 12, width: "100%" }}>
                <button
                  type="button"
                  onClick={handleBack}
                  style={{
                    flex: 1,
                    padding: "12px 24px",
                    borderRadius: 8,
                    border: "1px solid #6b7280",
                    background: "transparent",
                    color: "#d1d5db",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={otp.length !== 6 || loading}
                  style={{
                    flex: 2,
                    padding: "12px 24px",
                    borderRadius: 8,
                    border: "none",
                    background: otp.length === 6 ? "#ef4444" : "#6b7280",
                    color: "#fff",
                    cursor: otp.length === 6 ? "pointer" : "not-allowed",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {loading ? "Deleting..." : "Delete"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default OtpModal;
export { OtpModal };
