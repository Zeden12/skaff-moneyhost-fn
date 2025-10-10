import React, { useState } from "react";
import { generateOtp, verifyOtp, resendOtp } from "../../api/transaction";
import { transferFunds } from "../../api/transaction";
import { VIP_TRANSFER_THRESHOLD } from "../../types/vip";
import { VIP_CONFIG } from "../../config/app.config";
import VipRequestModal from "./VipRequestModal";

const TransferForm: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [amount, setAmount] = useState("");
  const [receiverProfileShareId, setReceiverProfileShareId] = useState("");
  const [note, setNote] = useState("");
  const [showVipModal, setShowVipModal] = useState(false);
  const [showVipRequestModal, setShowVipRequestModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [transferResult, setTransferResult] = useState<string | null>(null);
  const [resendLoading, setResendLoading] = useState(false);
  const [showTransferResultModal, setShowTransferResultModal] = useState(false);

  const handleReceiverIdChange = (value: string) => {
    setReceiverProfileShareId(value.trim());
    // Optionally, add validation or suggestions logic here if needed
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiverProfileShareId) {
      setTransferResult("Please enter a valid receiver profile share ID.");
      return;
    }
    if (!amount || amount.trim() === "") {
      setTransferResult("Please enter an amount.");
      return;
    }
    
    const numericAmount = Number(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setTransferResult("Please enter a valid amount.");
      return;
    }
    
    // Check VIP threshold (200,000 RWF)
    if (numericAmount > VIP_TRANSFER_THRESHOLD) {
      setShowVipRequestModal(true);
      return;
    }
    setShowOtpModal(true);
    setOtpError(undefined);
    setTransferResult(null);
  };

  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    setOtpError(undefined);
    verifyOtp({ otp, purpose: "transfer" })
      .then(async (res) => {
        if (res.success) {
          setTransferResult(res.message || "OTP verified successfully");
          try {
            setOtpLoading(true);
            const transferRes = await transferFunds({
              receiverProfileShareId,
              amount: Number(amount),
              description: note ? note : undefined,
            });
            setOtpLoading(false);
            if (transferRes && transferRes.success) {
              setShowOtpModal(false);
              setShowTransferResultModal(true);
              setTransferResult(transferRes.message || "Transfer is complete.");
              setAmount("");
              setReceiverProfileShareId("");
              setNote("");
            } else {
              setShowOtpModal(false);
              setShowTransferResultModal(true);
              setTransferResult(
                transferRes && transferRes.message
                  ? transferRes.message
                  : "Failed to request transfer."
              );
            }
          } catch (transferError: any) {
            setOtpLoading(false);
            
            // Handle VIP_REQUIRED error
            if (transferError?.response?.data?.code === 'VIP_REQUIRED') {
              setShowOtpModal(false);
              setShowVipRequestModal(true);
              return;
            }
            
            setShowOtpModal(false);
            setShowTransferResultModal(true);
            setTransferResult(
              transferError?.response?.data?.message || "Failed to request transfer."
            );
          }
        } else {
          setOtpLoading(false);
          setOtpError(res.message || "Invalid OTP");
        }
      })
      .catch((err) => {
        setOtpLoading(false);
        const message = (err as { response?: { data?: { message?: string } } })
          ?.response?.data?.message;
        if (message) {
          setOtpError(message);
        } else {
          setOtpError("OTP verification failed");
        }
      });
  };

  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 3000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
          maxWidth: 420,
          width: "100%",
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: 600,
            marginBottom: 18,
          }}
        >
          Transfer Funds
        </h3>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 18 }}
        >
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                marginBottom: 6,
                display: "block",
              }}
            >
              Amount (RWF)
            </label>
            <input
              type="number"
              min={1000}
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                marginBottom: 6,
                display: "block",
              }}
            >
              Receiver Profile Share ID
            </label>
            <input
              type="text"
              value={receiverProfileShareId}
              onChange={(e) => handleReceiverIdChange(e.target.value)}
              placeholder="Enter receiver profile share ID"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontWeight: 500,
                marginBottom: 6,
                display: "block",
              }}
            >
              Note (optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note (optional)"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <button
            type="submit"
            disabled={otpLoading}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px 0",
              fontWeight: 700,
              fontSize: 16,
              cursor: otpLoading ? "not-allowed" : "pointer",
              marginTop: 8,
            }}
          >
            {otpLoading ? "Transferring..." : "Transfer"}
          </button>
        </form>
        {showVipModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.5)",
              zIndex: 3000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setShowVipModal(false)}
          >
            <div
              style={{
                background: "#23263a",
                color: "#fff",
                borderRadius: 12,
                padding: 32,
                minWidth: 320,
                boxShadow: "0 4px 32px #0004",
                textAlign: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
                VIP Room Suggestion
              </div>
              <div style={{ color: "#fff", fontSize: 15, marginBottom: 18 }}>
                Your transfer amount exceeds 200,000 RWF.
                <br />
                For large transactions, we recommend using the <b>
                  VIP Room
                </b>{" "}
                for higher limits and priority processing.
                <br />
                Would you like to visit the VIP Room page?
              </div>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 8,
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                  marginRight: 8,
                }}
                onClick={() => (window.location.href = "/user/vip-room")}
              >
                Go to VIP Room
              </button>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 8,
                  background: "#334155",
                  color: "#fff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
                onClick={() => setShowVipModal(false)}
              >
                Continue Anyway
              </button>
            </div>
          </div>
        )}

        {/* OTP Modal */}
        {showOtpModal && (
          <div
            className="otp-modal"
            style={{
              marginTop: 24,
              background: "#181c2f",
              borderRadius: 8,
              padding: 24,
            }}
          >
            <h3 style={{ color: "#fff", marginBottom: 12 }}>OTP Required</h3>
            {!otpSent ? (
              <button
                type="button"
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 16px",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: otpLoading ? "not-allowed" : "pointer",
                  marginBottom: 12,
                }}
                onClick={async () => {
                  setOtpLoading(true);
                  setTransferResult(null);
                  try {
                    const res = await generateOtp();
                    if (res.data?.success) {
                      setOtpSent(true);
                      setTransferResult("OTP sent to your email.");
                    } else {
                      setTransferResult(
                        res.data?.message ?? "Failed to send OTP."
                      );
                    }
                  } catch (err: unknown) {
                    console.error("OTP generation error:", err);
                    const message = (
                      err as { response?: { data?: { message?: string } } }
                    )?.response?.data?.message;
                    setTransferResult(
                      "Failed to send OTP: " + (message ?? "Unknown error")
                    );
                  }
                  setOtpLoading(false);
                }}
                disabled={otpLoading}
              >
                {otpLoading ? "Generating..." : "Generate OTP"}
              </button>
            ) : (
              <>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  style={{
                    width: "100%",
                    padding: 10,
                    borderRadius: 8,
                    border: "1.5px solid #334155",
                    background: "#23263a",
                    color: "#fff",
                    fontSize: 16,
                    marginBottom: 12,
                  }}
                />
                <button
                  type="button"
                  style={{
                    background: "#10b981",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: otpLoading ? "not-allowed" : "pointer",
                    marginRight: 8,
                  }}
                  onClick={() => handleOtpConfirm(otp)}
                  disabled={otpLoading || !otp}
                >
                  {otpLoading ? "Verifying..." : "Verify OTP"}
                </button>
                <button
                  type="button"
                  style={{
                    background: "#334155",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: resendLoading ? "not-allowed" : "pointer",
                  }}
                  onClick={async () => {
                    setResendLoading(true);
                    try {
                      const res = await resendOtp();
                      if (res.data.success) {
                        setTransferResult("OTP resent to your email.");
                      } else {
                        setTransferResult("Failed to resend OTP.");
                      }
                    } catch {
                      setTransferResult("Failed to resend OTP.");
                    }
                    setResendLoading(false);
                  }}
                  disabled={resendLoading}
                >
                  Resend OTP
                </button>
              </>
            )}
            {otpError && (
              <div style={{ color: "#ef4444", marginTop: 8 }}>{otpError}</div>
            )}
            <button
              type="button"
              style={{
                marginTop: 12,
                background: "#334155",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "8px 16px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
              onClick={() => {
                setShowOtpModal(false);
                setOtpError(undefined);
                setOtpLoading(false);
                setOtpSent(false);
                setOtp("");
              }}
            >
              Cancel
            </button>
          </div>
        )}
        {/* Transfer Result Modal */}
        {showTransferResultModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.5)",
              zIndex: 4000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setShowTransferResultModal(false)}
          >
            <div
              style={{
                background: "#23263a",
                color: "#fff",
                borderRadius: 12,
                padding: 32,
                minWidth: 320,
                boxShadow: "0 4px 32px #0004",
                textAlign: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
                {typeof transferResult === "string" &&
                  (/success|complete/i.test(transferResult)
                    ? "Success"
                    : "Error")}
              </div>
              <div
                style={{
                  color:
                    typeof transferResult === "string" &&
                    /success|complete/i.test(transferResult)
                      ? "#10b981"
                      : "#ef4444",
                  fontSize: 15,
                  marginBottom: 18,
                }}
              >
                {transferResult}
              </div>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 8,
                  background:
                    typeof transferResult === "string" &&
                    /success|complete/i.test(transferResult)
                      ? "#10b981"
                      : "#ef4444",
                  color: "#fff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
                onClick={() => setShowTransferResultModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
        <button
          onClick={onClose}
          style={{
            background: "#334155",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          Close
        </button>

        {/* VIP Request Modal */}
        <VipRequestModal
          open={showVipRequestModal}
          onClose={() => setShowVipRequestModal(false)}
          initialData={{
            receiverProfileShareId,
            amount: Number(amount) || 0,
            note,
          }}
          onSuccess={() => {
            setShowVipRequestModal(false);
            setShowTransferResultModal(true);
            setTransferResult(VIP_CONFIG.MESSAGES.REQUEST_SUBMITTED);
            // Reset form
            setAmount("");
            setReceiverProfileShareId("");
            setNote("");
          }}
        />
      </div>
    </div>
  );
};

export default TransferForm;
