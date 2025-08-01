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

type ApproveUserModalProps = {
  user: User;
  onClose: () => void;
};

const ApproveUserModal: React.FC<ApproveUserModalProps> = ({
  user,
  onClose,
}) => {
  const { isMobile } = useResponsive();
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleApprove = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process approve
    setShowOtpModal(false);
    onClose();
    // You could show a success message here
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
              fontSize: isMobile ? 18 : 22,
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h2
            style={{
              fontSize: isMobile ? 16 : 20,
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            Approve User
          </h2>
          <form onSubmit={handleApprove}>
            <div style={{ marginBottom: 18 }}>
              Are you sure you want to approve{" "}
              <b>
                {user.firstName} {user.lastName}
              </b>{" "}
              ({user.email})?
            </div>
            <div
              style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}
            >
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: "8px 18px",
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
                  padding: "8px 18px",
                  background: "#10b981",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Approve
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </>
  );
};

export default ApproveUserModal;
