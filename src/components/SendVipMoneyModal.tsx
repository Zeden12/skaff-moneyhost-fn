import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "../api/auth";
import { generateOtp, verifyOtp } from "../api/otp";

interface SendVipMoneyModalProps {
  open: boolean;
  onClose: () => void;
}

const vipMoneySchema = z.object({
  receiverProfileShareId: z.string().min(3, "Required"),
  amount: z.number().min(1, "Amount must be greater than 0"),
  note: z.string().min(1, "Note required"),
});

type VipMoneyForm = z.infer<typeof vipMoneySchema>;

const SendVipMoneyModal: React.FC<SendVipMoneyModalProps> = ({
  open,
  onClose,
}) => {
  const [step, setStep] = useState<"form" | "otpRequired" | "otp">("form");
  const [serverError, setServerError] = useState<string | null>(null);
  const [pendingData, setPendingData] = useState<VipMoneyForm | null>(null);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VipMoneyForm>({
    resolver: zodResolver(vipMoneySchema),
    defaultValues: {
      receiverProfileShareId: "",
      amount: 0,
      note: "",
    },
  });

  // Step 1: User submits form, show OTP required modal
  const handleFormSubmit = async (data: VipMoneyForm) => {
    setLoading(true);
    setServerError(null);
    try {
      setPendingData(data);
      setStep("otpRequired");
    } catch (e: unknown) {
      if (
        e &&
        typeof e === "object" &&
        "response" in e &&
        e.response &&
        typeof e.response === "object" &&
        "data" in e.response &&
        e.response.data &&
        typeof e.response.data === "object" &&
        "message" in e.response.data
      ) {
        setServerError(
          (e.response.data as { message?: string }).message ||
            "Failed to start transfer"
        );
      } else {
        setServerError("Failed to start transfer");
      }
    } finally {
      setLoading(false);
    }
  };

  // Step 2: User confirms OTP required, generate OTP
  const handleGenerateOtp = async () => {
    setLoading(true);
    setOtpError(null);
    try {
      await generateOtp("transfer");
      setOtpSent(true);
      setStep("otp");
    } catch (e: unknown) {
      if (
        e &&
        typeof e === "object" &&
        "response" in e &&
        e.response &&
        typeof e.response === "object" &&
        "data" in e.response &&
        e.response.data &&
        typeof e.response.data === "object" &&
        "message" in e.response.data
      ) {
        setOtpError(
          (e.response.data as { message?: string }).message ||
            "Failed to send OTP"
        );
      } else {
        setOtpError("Failed to send OTP");
      }
    } finally {
      setLoading(false);
    }
  };

  // Step 3: User enters OTP, verify, then transfer
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError(null);
    setLoading(true);
    try {
      // 1. Verify OTP
      await verifyOtp("transfer", otp);
      // 2. Transfer money
      if (pendingData) {
        await api.post("/api/transaction/vip-requests", pendingData);
      }
      setStep("form");
      setOtp("");
      setPendingData(null);
      onClose();
    } catch (e: unknown) {
      if (
        e &&
        typeof e === "object" &&
        "response" in e &&
        e.response &&
        typeof e.response === "object" &&
        "data" in e.response &&
        e.response.data &&
        typeof e.response.data === "object" &&
        "message" in e.response.data
      ) {
        setOtpError(
          (e.response.data as { message?: string }).message ||
            "OTP verification or transfer failed"
        );
      } else {
        setOtpError("OTP verification or transfer failed");
      }
    } finally {
      setLoading(false);
    }
  };

  // Step 4: Resend OTP
  const handleResendOtp = async () => {
    setOtpError(null);
    setLoading(true);
    try {
      await generateOtp("transfer");
      setOtpSent(true);
    } catch {
      setOtpError("Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 32,
          minWidth: 320,
          color: "#fff",
          boxShadow: "0 4px 24px #0008",
        }}
      >
        <h2 style={{ marginBottom: 18 }}>Send VIP Money</h2>
        {step === "form" && (
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div style={{ marginBottom: 14 }}>
              <label>Receiver Profile Share ID</label>
              <input
                {...register("receiverProfileShareId")}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  border: "1px solid #334155",
                  marginTop: 4,
                }}
                disabled={loading}
              />
              {errors.receiverProfileShareId && (
                <div style={{ color: "#f87171", fontSize: 13 }}>
                  {errors.receiverProfileShareId.message}
                </div>
              )}
            </div>
            <div style={{ marginBottom: 14 }}>
              <label>Amount</label>
              <input
                type="number"
                {...register("amount", { valueAsNumber: true })}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  border: "1px solid #334155",
                  marginTop: 4,
                }}
                disabled={loading}
              />
              {errors.amount && (
                <div style={{ color: "#f87171", fontSize: 13 }}>
                  {errors.amount.message}
                </div>
              )}
            </div>
            <div style={{ marginBottom: 18 }}>
              <label>Note</label>
              <input
                {...register("note")}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  border: "1px solid #334155",
                  marginTop: 4,
                }}
                disabled={loading}
              />
              {errors.note && (
                <div style={{ color: "#f87171", fontSize: 13 }}>
                  {errors.note.message}
                </div>
              )}
            </div>
            {serverError && (
              <div style={{ color: "#f87171", marginBottom: 10 }}>
                {serverError}
              </div>
            )}
            <button
              type="submit"
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                marginRight: 10,
              }}
              disabled={loading}
            >
              Send
            </button>
            <button
              type="button"
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#334155",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
          </form>
        )}
        {step === "otpRequired" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 18, fontSize: 16 }}>
              <b>This action requires OTP verification.</b>
              <br />
              Click below to receive an OTP code on your registered device.
            </div>
            {otpSent && (
              <div style={{ color: "#22c55e", marginBottom: 10 }}>
                OTP has been sent to your registered device.
              </div>
            )}
            {otpError && (
              <div style={{ color: "#f87171", marginBottom: 10 }}>
                {otpError}
              </div>
            )}
            <button
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                marginRight: 10,
              }}
              onClick={handleGenerateOtp}
              disabled={loading}
            >
              Send OTP
            </button>
            <button
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#334155",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
              onClick={() => {
                setStep("form");
                setPendingData(null);
              }}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        )}
        {step === "otp" && (
          <form onSubmit={(e) => handleOtpSubmit(e)}>
            <div style={{ marginBottom: 14 }}>
              <label>Enter OTP</label>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  border: "1px solid #334155",
                  marginTop: 4,
                }}
                disabled={loading}
              />
              {otpError && (
                <div style={{ color: "#f87171", fontSize: 13 }}>{otpError}</div>
              )}
            </div>
            <button
              type="submit"
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                marginRight: 10,
              }}
              disabled={loading}
            >
              Verify OTP & Send
            </button>
            <button
              type="button"
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#22c55e",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                marginRight: 10,
              }}
              onClick={handleResendOtp}
              disabled={loading}
            >
              Resend OTP
            </button>
            <button
              type="button"
              style={{
                padding: "10px 28px",
                borderRadius: 8,
                background: "#334155",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
              onClick={() => {
                setStep("form");
                setOtp("");
                setPendingData(null);
              }}
              disabled={loading}
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SendVipMoneyModal;
