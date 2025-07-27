import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

const paymentMethods = [
  { id: "bank", label: "Bank Transfer" },
  { id: "mobile", label: "Mobile Money" },
  { id: "card", label: "Credit/Debit Card" },
];

interface UserDepositFormProps {
  onSubmit?: (amount: number, method: string) => void;
  loading?: boolean;
  error?: string;
}

const UserDepositForm: React.FC<UserDepositFormProps> = ({
  onSubmit,
  loading,
  error,
}) => {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState(paymentMethods[0].id);
  const [localError, setLocalError] = useState<string | undefined>(undefined);
  const [showOtp, setShowOtp] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpLoading, setOtpLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) < 1000) {
      setLocalError("Please enter a valid amount (min 1,000 RWF)");
      return;
    }
    setLocalError(undefined);
    setShowOtp(true);
  };

  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtp(false);
        setOtpLoading(false);
        setOtpError(undefined);
        if (onSubmit) onSubmit(Number(amount), method);
        alert(`Deposit of ${amount} RWF via ${method} submitted!`);
        setAmount("");
        setMethod(paymentMethods[0].id);
      } else {
        setOtpError("Invalid OTP. Please try again.");
        setOtpLoading(false);
      }
    }, 1200);
  };

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginBottom: 24,
        maxWidth: 420,
        width: "100%",
        boxSizing: "border-box",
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
        Deposit Funds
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
            Payment Method
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
            }}
          >
            {paymentMethods.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        {(localError || error) && (
          <div style={{ color: "#ef4444", fontSize: 14, marginTop: -8 }}>
            {localError || error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontWeight: 700,
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8,
            width: "100%",
          }}
        >
          {loading ? "Processing..." : "Deposit"}
        </button>
      </form>
      {showOtp && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => {
            setShowOtp(false);
            setOtpLoading(false);
            setOtpError(undefined);
          }}
          loading={otpLoading}
          error={otpError}
        />
      )}
    </div>
  );
};

export default UserDepositForm;
