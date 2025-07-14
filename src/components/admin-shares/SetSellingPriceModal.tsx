import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type Share = {
  id: string;
  company: string;
  availableShares: number;
  totalShares: number;
  costPerShare: number;
  interestRate: number;
  sellingPrice?: number;
};

type SetSellingPriceModalProps = {
  share: Share;
  onSetSellingPrice: (shareId: string, sellingPrice: number) => void;
  onClose: () => void;
};

const SetSellingPriceModal: React.FC<SetSellingPriceModalProps> = ({
  share,
  onSetSellingPrice,
  onClose,
}) => {
  const [sellingPrice, setSellingPrice] = useState(share.sellingPrice || 0);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sellingPrice <= 0) return;
    setShowOtpModal(true);
    setOtpError(undefined);
  };

  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    // Simulate OTP verification (replace with real API call)
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtpModal(false);
        setOtpLoading(false);
        setOtpError(undefined);
        onSetSellingPrice(share.id, sellingPrice);
        onClose();
      } else {
        setOtpError("Invalid OTP. Try 123456 for demo.");
        setOtpLoading(false);
      }
    }, 800);
  };

  const handleOtpClose = () => {
    setShowOtpModal(false);
    setOtpError(undefined);
    setOtpLoading(false);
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
          minWidth: 400,
          color: "#fff",
          maxWidth: 500,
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
          Set Selling Price
        </h2>

        <div
          style={{
            background: "#181c2f",
            borderRadius: 8,
            padding: 16,
            marginBottom: 20,
            border: "1px solid #334155",
          }}
        >
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: "#94a3b8", fontSize: 14 }}>Company: </span>
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
              {share.company}
            </span>
          </div>
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: "#94a3b8", fontSize: 14 }}>
              Cost Per Share:{" "}
            </span>
            <span style={{ color: "#60a5fa", fontSize: 14, fontWeight: 600 }}>
              ${share.costPerShare.toLocaleString()}
            </span>
          </div>
          <div>
            <span style={{ color: "#94a3b8", fontSize: 14 }}>
              Available Shares:{" "}
            </span>
            <span style={{ color: "#a78bfa", fontSize: 14, fontWeight: 600 }}>
              {share.availableShares}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <label
              style={{
                color: "#94a3b8",
                fontSize: 14,
                display: "block",
                marginBottom: 8,
              }}
            >
              Selling Price Per Share (USD)
            </label>
            <input
              type="number"
              placeholder="e.g. 105000"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(Number(e.target.value))}
              min={0}
              required
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
            {sellingPrice > 0 && (
              <div style={{ color: "#64748b", fontSize: 13, marginTop: 8 }}>
                Total Value:{" "}
                <b>
                  ${(sellingPrice * share.availableShares).toLocaleString()}
                </b>
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "10px 20px",
                background: "#334155",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={sellingPrice <= 0}
              style={{
                padding: "10px 20px",
                background: sellingPrice <= 0 ? "#334155" : "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: sellingPrice <= 0 ? "not-allowed" : "pointer",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Set Selling Price
            </button>
          </div>
        </form>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          loading={otpLoading}
          error={otpError}
        />
      )}
    </div>
  );
};

export default SetSellingPriceModal;
