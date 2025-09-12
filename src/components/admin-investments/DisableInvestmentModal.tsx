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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-40">
      <div
        className={
          isMobile
            ? "relative bg-slate-800 rounded-none px-3 py-2 w-full max-w-full text-white shadow-xl text-xs"
            : "relative bg-slate-800 rounded-lg px-6 py-6 w-full max-w-md text-white shadow-xl text-sm"
        }
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-lg hover:text-green-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-base font-bold mb-2">Disable Investment</h2>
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
