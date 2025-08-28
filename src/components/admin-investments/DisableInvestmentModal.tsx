import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";
import { useResponsive } from "../../hooks/useResponsive";

type Investment = {
  id: string;
  name: string;
  investor: string;
  value: number;
  status: "enabled" | "disabled";
  date: string;
  returns: number;
};

type DisableInvestmentModalProps = {
  investment: Investment;
  onClose: () => void;
};

const DisableInvestmentModal: React.FC<DisableInvestmentModalProps> = ({
  investment,
  onClose,
}) => {
  const { isMobile } = useResponsive();
  const [submitted, setSubmitted] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleDisable = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process disable
    console.log("OTP entered:", otp); // Use otp to resolve warning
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
          borderRadius: isMobile ? 0 : 12,
          padding: isMobile ? 12 : 32,
          minWidth: isMobile ? undefined : 340,
          color: "#fff",
          maxWidth: isMobile ? "100vw" : 400,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
          width: isMobile ? "100vw" : undefined,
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
          Disable Investment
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
            Investment disabled! (mock)
          </div>
        ) : (
          <form onSubmit={handleDisable}>
            <div style={{ marginBottom: 18 }}>
              Are you sure you want to <b>disable</b> <b>{investment.name}</b> (
              {investment.investor})?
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

export default DisableInvestmentModal;
