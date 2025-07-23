import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

const agents = [
  { id: "a1", name: "Agent A", location: "Kigali" },
  { id: "a2", name: "Agent B", location: "Huye" },
  { id: "a3", name: "Agent C", location: "Musanze" },
];

const WithdrawForm: React.FC = () => {
  const [amount, setAmount] = useState("");
  const [agent, setAgent] = useState(agents[0].id);
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtp(true);
  };

  const handleOtpConfirm = (otp: string) => {
    setLoading(true);
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtp(false);
        setLoading(false);
        setOtpError(undefined);
        alert("Withdrawal request submitted!");
        setAmount("");
        setAgent(agents[0].id);
      } else {
        setOtpError("Invalid OTP. Please try again.");
        setLoading(false);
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
        Request Withdrawal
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
            Select Agent
          </label>
          <select
            value={agent}
            onChange={(e) => setAgent(e.target.value)}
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
            {agents.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.location})
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontWeight: 700,
            fontSize: 16,
            cursor: "pointer",
            marginTop: 8,
          }}
        >
          Continue
        </button>
      </form>
      {showOtp && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => {
            setShowOtp(false);
            setLoading(false);
            setOtpError(undefined);
          }}
          loading={loading}
          error={otpError}
        />
      )}
    </div>
  );
};

export default WithdrawForm;
