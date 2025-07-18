import React, { useState } from "react";

type Agent = { id: string; name: string };
type Props = {
  agents: Agent[];
  onSubmit: (
    agentId: string,
    amount: number,
    source: string,
    otp: string
  ) => void;
};

const WithdrawFundsForm: React.FC<Props> = ({ agents, onSubmit }) => {
  const [agentId, setAgentId] = useState(agents[0]?.id || "");
  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("available");
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtp(true);
  };
  const handleOtpConfirm = () => {
    onSubmit(agentId, Number(amount), source, otp);
    setShowOtp(false);
    setAmount("");
    setOtp("");
  };
  const handleOtpCancel = () => {
    setShowOtp(false);
    setOtp("");
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: 18,
          flexWrap: "wrap",
          alignItems: "flex-end",
        }}
      >
        <div>
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Agent</label>
          <select
            value={agentId}
            onChange={(e) => setAgentId(e.target.value)}
            style={{
              padding: 8,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#23263a",
              color: "#fff",
              fontSize: 14,
            }}
            required
          >
            {agents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Amount (RWF)</label>
          <input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              padding: 8,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#23263a",
              color: "#fff",
              fontSize: 14,
              minWidth: 120,
            }}
            required
          />
        </div>
        <div>
          <label style={{ color: "#cbd5e1", fontSize: 13 }}>Source</label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            style={{
              padding: 8,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#23263a",
              color: "#fff",
              fontSize: 14,
            }}
          >
            <option value="available">Available Balance</option>
            <option value="savings">Savings Account</option>
          </select>
        </div>
        <button
          type="submit"
          style={{
            padding: "8px 24px",
            borderRadius: 8,
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
            marginTop: 18,
          }}
        >
          Submit
        </button>
      </form>
      {/* OTP Modal */}
      {showOtp && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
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
              borderRadius: 16,
              minWidth: 320,
              maxWidth: 360,
              color: "#fff",
              boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
              position: "relative",
              padding: 32,
              width: "100%",
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>
              Enter OTP to Confirm Withdrawal
            </h3>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              style={{
                padding: 10,
                borderRadius: 8,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 15,
                width: "100%",
                marginBottom: 18,
              }}
              required
            />
            <div
              style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
            >
              <button
                onClick={handleOtpCancel}
                style={{
                  padding: "8px 18px",
                  borderRadius: 8,
                  border: "none",
                  background: "#334155",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleOtpConfirm}
                style={{
                  padding: "8px 18px",
                  borderRadius: 8,
                  border: "none",
                  background: "#2563eb",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
                disabled={!otp}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WithdrawFundsForm;
