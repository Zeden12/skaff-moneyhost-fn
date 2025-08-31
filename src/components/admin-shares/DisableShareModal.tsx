import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type Share = {
  id: string;
  name: string;
  company: string;
  value: number;
  status: "enabled" | "disabled";
  transactions: number;
};

type DisableShareModalProps = {
  share: Share;
  onClose: () => void;
};

const DisableShareModal: React.FC<DisableShareModalProps> = ({
  share,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleDisable = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Use the otp value (e.g., send to backend or log)
    console.log("OTP entered:", otp);
    // TODO: Add backend verification logic here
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
          minWidth: 340,
          color: "#fff",
          maxWidth: 400,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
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
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
          Disable Share
        </h2>
        {submitted ? (
          <div
            style={{
              color: "#ef4444",
              fontWeight: 700,
              fontSize: 18,
              textAlign: "center",
              margin: "24px 0",
            }}
          >
            Share disabled! (mock)
          </div>
        ) : (
          <form onSubmit={handleDisable}>
            <div style={{ marginBottom: 18 }}>
              Are you sure you want to <b>disable</b> <b>{share.name}</b> (
              {share.company})?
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
      </div>
      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </div>
  );
};

export default DisableShareModal;
