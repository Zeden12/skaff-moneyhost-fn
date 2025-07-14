import React, { useState } from "react";
import { X, DollarSign, TrendingDown, Users } from "lucide-react";
import { OtpModal } from "../admin-common/OtpModal";

interface ShareSellingModalProps {
  share: {
    id: string;
    companyName: string;
    currentPrice: number;
    totalShares: number;
    availableShares: number;
    sellingPrice?: number;
  };
  onSetSellingPrice: (shareId: string, sellingPrice: number) => void;
  onClose: () => void;
}

const ShareSellingModal: React.FC<ShareSellingModalProps> = ({
  share,
  onSetSellingPrice,
  onClose,
}) => {
  const [sellingPrice, setSellingPrice] = useState(
    share.sellingPrice || share.currentPrice
  );
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpLoading, setOtpLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sellingPrice <= 0) return;
    setShowOtpModal(true);
    setOtpError(undefined);
  };

  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    // Simulate OTP check (replace with real API call)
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

  const priceDifference = sellingPrice - share.currentPrice;
  const priceChangePercent = (
    (priceDifference / share.currentPrice) *
    100
  ).toFixed(2);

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
            background: "#1e293b",
            borderRadius: 12,
            padding: 32,
            maxWidth: 500,
            width: "90vw",
            maxHeight: "90vh",
            overflowY: "auto",
            border: "1px solid #334155",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <TrendingDown size={24} color="#f59e0b" />
              <h2
                style={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                Set Selling Price
              </h2>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                padding: 4,
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Share Info */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 8,
              padding: 20,
              marginBottom: 24,
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              {share.companyName}
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                fontSize: 14,
              }}
            >
              <div>
                <span style={{ color: "#94a3b8" }}>Current Price:</span>
                <div style={{ color: "#fff", fontWeight: 600 }}>
                  {share.currentPrice.toLocaleString()} Rwf
                </div>
              </div>
              <div>
                <span style={{ color: "#94a3b8" }}>Total Shares:</span>
                <div style={{ color: "#fff", fontWeight: 600 }}>
                  {share.totalShares.toLocaleString()}
                </div>
              </div>
              <div>
                <span style={{ color: "#94a3b8" }}>Available Shares:</span>
                <div style={{ color: "#fff", fontWeight: 600 }}>
                  {share.availableShares.toLocaleString()}
                </div>
              </div>
              <div>
                <span style={{ color: "#94a3b8" }}>Current Selling Price:</span>
                <div style={{ color: "#fff", fontWeight: 600 }}>
                  {share.sellingPrice
                    ? `${share.sellingPrice.toLocaleString()} Rwf`
                    : "Not set"}
                </div>
              </div>
            </div>
          </div>

          {/* Selling Price Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  fontSize: 14,
                  fontWeight: 500,
                  marginBottom: 8,
                }}
              >
                New Selling Price (Rwf)
              </label>
              <div style={{ position: "relative" }}>
                <DollarSign
                  size={20}
                  color="#94a3b8"
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                />
                <input
                  type="number"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Number(e.target.value))}
                  style={{
                    width: "100%",
                    padding: "12px 12px 12px 40px",
                    borderRadius: 8,
                    background: "#23263a",
                    border: "1px solid #334155",
                    color: "#fff",
                    fontSize: 16,
                    outline: "none",
                  }}
                  placeholder="Enter selling price"
                  min="0"
                  step="1000"
                />
              </div>
            </div>

            {/* Price Change Indicator */}
            {sellingPrice !== share.currentPrice && (
              <div
                style={{
                  background: priceDifference > 0 ? "#065f46" : "#7f1d1d",
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <TrendingDown
                  size={20}
                  color={priceDifference > 0 ? "#10b981" : "#ef4444"}
                />
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>
                    Price {priceDifference > 0 ? "Increase" : "Decrease"}
                  </div>
                  <div
                    style={{
                      color: priceDifference > 0 ? "#10b981" : "#ef4444",
                      fontSize: 12,
                    }}
                  >
                    {priceDifference > 0 ? "+" : ""}
                    {priceDifference.toLocaleString()} Rwf ({priceChangePercent}
                    %)
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div
              style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
            >
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: "12px 24px",
                  borderRadius: 8,
                  background: "none",
                  border: "1px solid #334155",
                  color: "#94a3b8",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sellingPrice <= 0}
                style={{
                  padding: "12px 24px",
                  borderRadius: 8,
                  background: sellingPrice <= 0 ? "#334155" : "#f59e0b",
                  border: "none",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: sellingPrice <= 0 ? "not-allowed" : "pointer",
                }}
              >
                Set Selling Price
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={handleOtpClose}
          error={otpError}
          loading={otpLoading}
          title="Confirm Selling Price Change"
          message="Enter OTP to confirm the new selling price for this share."
        />
      )}
    </>
  );
};

export default ShareSellingModal;
