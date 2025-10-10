import React, { useState, useEffect } from "react";
import { generateOtp, verifyOtp, resendOtp } from "../../api/transaction";
import { createVipRequest } from "../../api/vip";
import { VipRequestInput } from "../../types/vip";
import { VIP_CONFIG } from "../../config/app.config";
import { formatCurrency } from "../../utils/currency";

interface VipRequestModalProps {
  open: boolean;
  onClose: () => void;
  initialData: {
    receiverProfileShareId: string;
    amount: number;
    note?: string;
  };
  onSuccess?: () => void;
}

const VipRequestModal: React.FC<VipRequestModalProps> = ({
  open,
  onClose,
  initialData,
  onSuccess,
}) => {
  const [step, setStep] = useState<"form" | "otp" | "success" | "error">("form");
  const [formData, setFormData] = useState<VipRequestInput>({
    receiverProfileShareId: initialData.receiverProfileShareId || "",
    amount: initialData.amount || 0,
    note: initialData.note || "",
  });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resendLoading, setResendLoading] = useState(false);

  // Update form data when initialData changes (when modal opens with new data)
  useEffect(() => {
    if (open && initialData) {
      setFormData({
        receiverProfileShareId: (initialData.receiverProfileShareId || "").trim(),
        amount: Number(initialData.amount) || 0,
        note: (initialData.note || "").trim(),
      });
    }
  }, [open, initialData]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Generate OTP for VIP transfer
      await generateOtp({ purpose: "vip-transfer" });
      setStep("otp");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Verify OTP first
      await verifyOtp({ otp, purpose: "vip-transfer" });
      
      // Create VIP request with cleaned data
      const cleanedData = {
        receiverProfileShareId: formData.receiverProfileShareId.trim(),
        amount: Number(formData.amount),
        note: formData.note?.trim() || "",
      };
      
      // Debug logging
      console.log("VIP Request Data being sent:", cleanedData);
      console.log("receiverProfileShareId length:", cleanedData.receiverProfileShareId.length);
      console.log("receiverProfileShareId chars:", [...cleanedData.receiverProfileShareId]);
      
      await createVipRequest(cleanedData);
      
      setStep("success");
      onSuccess?.();
    } catch (err: any) {
      console.error("VIP Request Error:", err);
      setError(err.response?.data?.message || "Failed to create VIP request");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResendLoading(true);
    setError(null);
    
    try {
      await resendOtp({ purpose: "vip-transfer" });
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  const resetModal = () => {
    setStep("form");
    setOtp("");
    setError(null);
    setLoading(false);
    setFormData({
      receiverProfileShareId: initialData.receiverProfileShareId || "",
      amount: initialData.amount || 0,
      note: initialData.note || "",
    });
  };

  const handleClose = () => {
    resetModal();
    onClose();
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
        background: "rgba(0,0,0,0.7)",
        zIndex: 4000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={handleClose}
    >
      <div
        style={{
          background: "#23263a",
          color: "#fff",
          borderRadius: 12,
          padding: 32,
          minWidth: 400,
          maxWidth: 500,
          boxShadow: "0 4px 32px #0008",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {step === "form" && (
          <>
            <h2 style={{ margin: "0 0 20px 0", fontSize: 20, fontWeight: 600 }}>
              🌟 VIP Transfer Request
            </h2>
            <div style={{ color: "#94a3b8", fontSize: 14, marginBottom: 20 }}>
              Your transfer amount of <strong style={{ color: "#10b981" }}>
                {formData.amount > 0 ? formatCurrency(formData.amount) : formatCurrency(VIP_CONFIG.TRANSFER_THRESHOLD + 1)}
              </strong> exceeds the regular limit of <strong style={{ color: "#f59e0b" }}>
                {formatCurrency(VIP_CONFIG.TRANSFER_THRESHOLD)}
              </strong>. Please submit a VIP request for admin approval.
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 6, fontSize: 14, fontWeight: 500, color: "#e2e8f0" }}>
                  Receiver ID
                </label>
                <input
                  type="text"
                  value={formData.receiverProfileShareId}
                  onChange={(e) => setFormData({ ...formData, receiverProfileShareId: e.target.value.trim() })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 6,
                    border: "2px solid #475569",
                    background: "#0f172a",
                    color: "#f1f5f9",
                    fontSize: 14,
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                  placeholder="Enter receiver profile ID"
                  required
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 6, fontSize: 14, fontWeight: 500, color: "#e2e8f0" }}>
                  Amount (RWF)
                </label>
                <input
                  type="number"
                  value={formData.amount || ""}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) || 0 })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 6,
                    border: "2px solid #475569",
                    background: "#0f172a",
                    color: "#f1f5f9",
                    fontSize: 14,
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                  placeholder="Enter amount"
                  required
                  min="200001"
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", marginBottom: 6, fontSize: 14, fontWeight: 500, color: "#e2e8f0" }}>
                  Note (Optional)
                </label>
                <textarea
                  value={formData.note || ""}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="Add a note for this VIP transfer..."
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 6,
                    border: "2px solid #475569",
                    background: "#0f172a",
                    color: "#f1f5f9",
                    fontSize: 14,
                    minHeight: 80,
                    resize: "vertical",
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                  maxLength={500}
                />
              </div>

              {error && (
                <div style={{ color: "#ef4444", fontSize: 14, marginBottom: 16 }}>
                  {error}
                </div>
              )}

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  type="button"
                  onClick={handleClose}
                  style={{
                    flex: 1,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: "#374151",
                    color: "#fff",
                    border: "none",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    flex: 1,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: loading ? "#374151" : "#2563eb",
                    color: "#fff",
                    border: "none",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? "Sending OTP..." : "Submit VIP Request"}
                </button>
              </div>
            </form>
          </>
        )}

        {step === "otp" && (
          <>
            <h2 style={{ margin: "0 0 20px 0", fontSize: 20, fontWeight: 600 }}>
              🔐 Verify OTP
            </h2>
            <div style={{ color: "#94a3b8", fontSize: 14, marginBottom: 20 }}>
              Please enter the OTP sent to your registered device to confirm the VIP transfer request.
            </div>

            <form onSubmit={handleOtpSubmit}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", marginBottom: 6, fontSize: 14, fontWeight: 500, color: "#e2e8f0" }}>
                  OTP Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  style={{
                    width: "100%",
                    padding: "12px 12px",
                    borderRadius: 6,
                    border: "2px solid #475569",
                    background: "#0f172a",
                    color: "#f1f5f9",
                    fontSize: 16,
                    textAlign: "center",
                    letterSpacing: "2px",
                    boxSizing: "border-box",
                    outline: "none",
                  }}
                  maxLength={6}
                  required
                />
              </div>

              {error && (
                <div style={{ color: "#ef4444", fontSize: 14, marginBottom: 16 }}>
                  {error}
                </div>
              )}

              <div style={{ marginBottom: 20, textAlign: "center" }}>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendLoading}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#2563eb",
                    fontSize: 14,
                    cursor: resendLoading ? "not-allowed" : "pointer",
                    textDecoration: "underline",
                  }}
                >
                  {resendLoading ? "Resending..." : "Resend OTP"}
                </button>
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  style={{
                    flex: 1,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: "#374151",
                    color: "#fff",
                    border: "none",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  style={{
                    flex: 1,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: loading || otp.length !== 6 ? "#374151" : "#10b981",
                    color: "#fff",
                    border: "none",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: loading || otp.length !== 6 ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? "Verifying..." : "Confirm Request"}
                </button>
              </div>
            </form>
          </>
        )}

        {step === "success" && (
          <>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <h2 style={{ margin: "0 0 16px 0", fontSize: 20, fontWeight: 600 }}>
                VIP Request Submitted!
              </h2>
              <div style={{ color: "#94a3b8", fontSize: 14, marginBottom: 24 }}>
                Your VIP transfer request for <strong>{formatCurrency(formData.amount)}</strong> has 
                been submitted successfully. An admin will review and process your request shortly.
              </div>
              <button
                onClick={handleClose}
                style={{
                  padding: "10px 24px",
                  borderRadius: 6,
                  background: "#10b981",
                  color: "#fff",
                  border: "none",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VipRequestModal;