import React, { useState } from "react";
import OtpModal from "./OtpModal";
import { verifyOtp, generateOtp } from "../../api/otp";
import { verifyUser, rejectUser } from "../../api/users";

type User = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  verificationStatus: "pending" | "verified" | "rejected";
  documents: {
    id: string;
    type: string;
    status: "pending" | "approved" | "rejected";
    url: string;
  }[];
  createdAt: string;
};

type UserVerificationModalProps = {
  user: User;
  onVerify: (userId: string) => void;
  onReject: (userId: string, reason: string) => void;
  onClose: () => void;
};

const UserVerificationModal: React.FC<UserVerificationModalProps> = ({
  user,
  onVerify,
  onReject,
  onClose,
}) => {
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [action, setAction] = useState<"verify" | "reject" | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [otpLoading, setOtpLoading] = useState(false); // for OTP generation
  const [confirmLoading, setConfirmLoading] = useState(false); // for OTP verification
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  const handleAction = async (actionType: "verify" | "reject") => {
    setAction(actionType);
    setOtpError(undefined);
    setOtpLoading(true);
    try {
      await generateOtp("general");
      setShowOtpModal(true);
    } catch {
      setOtpError("Failed to generate OTP");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpConfirm = async (otpValue: string) => {
    setOtpError(undefined);
    setConfirmLoading(true);
    try {
      // First verify the OTP
      await verifyOtp("general", otpValue);
      
      if (action === "verify") {
        try {
          await verifyUser(user.id);
          onVerify(user.id);
        } catch (error) {
          console.error("Error verifying user:", error);
          setOtpError("Failed to verify user. Please try again.");
          setConfirmLoading(false);
          return;
        }
      } else if (action === "reject") {
        try {
          await rejectUser(user.id, rejectReason);
          onReject(user.id, rejectReason);
        } catch (error) {
          console.error("Error rejecting user:", error);
          setOtpError("Failed to reject user. Please try again.");
          setConfirmLoading(false);
          return;
        }
      }
      
      onClose();
      setAction(null);
      setRejectReason("");
      setShowOtpModal(false);
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setOtpError("Invalid or expired OTP");
    } finally {
      setConfirmLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.5)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 32,
            minWidth: 500,
            color: "#fff",
            maxHeight: "80vh",
            overflowY: "auto",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 22,
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
            User Verification
          </h2>

          <div style={{ marginBottom: 20 }}>
            <div style={{ marginBottom: 12 }}>
              <strong>Name:</strong> {user.name}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Email:</strong> {user.email}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Phone:</strong> {user.phoneNumber}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Status:</strong>
              <span
                style={{
                  color:
                    user.verificationStatus === "pending"
                      ? "#f59e0b"
                      : user.verificationStatus === "verified"
                      ? "#10b981"
                      : "#ef4444",
                  marginLeft: 8,
                  fontWeight: 600,
                }}
              >
                {user.verificationStatus.charAt(0).toUpperCase() +
                  user.verificationStatus.slice(1)}
              </span>
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Registered:</strong>{" "}
              {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>

          {user.verificationStatus === "pending" && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ marginBottom: 12 }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: 8,
                    color: "#94a3b8",
                  }}
                >
                  Rejection Reason (if rejecting):
                </label>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Optional: Provide reason for rejection..."
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: "1px solid #334155",
                    background: "#1e293b",
                    color: "#fff",
                    fontSize: 14,
                    minHeight: 60,
                    resize: "vertical",
                  }}
                />
              </div>

              <div
                style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
              >
                <button
                  onClick={() => handleAction("reject")}
                  disabled={otpLoading}
                  style={{
                    padding: "10px 20px",
                    background: otpLoading ? "#64748b" : "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                    fontWeight: 600,
                  }}
                >
                  {otpLoading ? "Generating OTP..." : "Reject"}
                </button>
                <button
                  onClick={() => handleAction("verify")}
                  disabled={otpLoading}
                  style={{
                    padding: "10px 20px",
                    background: otpLoading ? "#64748b" : "#10b981",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                    fontWeight: 600,
                  }}
                >
                  {otpLoading ? "Generating OTP..." : "Verify User"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          loading={confirmLoading}
          error={otpError}
          onConfirm={handleOtpConfirm}
          onClose={() => {
            setShowOtpModal(false);
            setOtpError(undefined);
            setAction(null);
          }}
        />
      )}
    </>
  );
};

export default UserVerificationModal;
