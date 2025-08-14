import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";
import { useResponsive } from "../../hooks/useResponsive";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
};

type DisableUserModalProps = {
  user: User;
  onClose: () => void;
};

const DisableUserModal: React.FC<DisableUserModalProps> = ({
  user,
  onClose,
}) => {
  const { isMobile } = useResponsive();
  const [submitted, setSubmitted] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [reason, setReason] = useState("");

  const handleDisable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert("Please provide a reason for disabling the user.");
      return;
    }
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process disable
    setShowOtpModal(false);
    setSubmitted(true);
    setTimeout(onClose, 1000);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.2)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: isMobile ? 0 : 12,
          padding: isMobile ? 12 : 32,
          minWidth: isMobile ? undefined : 360,
          color: "#fff",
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
        <h2
          style={{
            fontSize: isMobile ? 13 : 15,
            fontWeight: 700,
            marginBottom: 16,
          }}
        >
          Disable User
        </h2>
        {submitted ? (
          <div
            style={{
              color: "#ef4444",
              fontWeight: 700,
              fontSize: isMobile ? 12 : 14,
              textAlign: "center",
              margin: "24px 0",
            }}
          >
            User disabled! (mock)
          </div>
        ) : (
          <form onSubmit={handleDisable}>
            <div style={{ marginBottom: 18 }}>
              Are you sure you want to <b>disable</b>{" "}
              <b>
                {user.firstName} {user.lastName}
              </b>{" "}
              ({user.email})?
            </div>
            <div style={{ marginBottom: 18 }}>
              <label
                htmlFor="disable-reason"
                style={{
                  color: "#94a3b8",
                  fontWeight: 500,
                  fontSize: 14,
                  marginBottom: 6,
                  display: "block",
                }}
              >
                Reason for disabling:
              </label>
              <textarea
                id="disable-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason..."
                style={{
                  width: "100%",
                  minHeight: 60,
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "1px solid #334155",
                  background: "#1e293b",
                  color: "#fff",
                  fontSize: 12,
                  resize: "vertical",
                  marginTop: 4,
                }}
                required
              />
            </div>
            <div
              style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}
            >
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: "6px 15px",
                  background: "#334155",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: "6px 15px",
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Disable
              </button>
            </div>
          </form>
        )}
        {/* OTP Modal */}
        {showOtpModal && (
          <OtpModal
            onConfirm={handleOtpConfirm}
            onClose={() => setShowOtpModal(false)}
          />
        )}
      </div>
    </div>
  );
};

export default DisableUserModal;
