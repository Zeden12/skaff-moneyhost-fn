import React, { useState } from "react";
import WithdrawForm from "./WithdrawForm";

const modalBackdropStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  zIndex: 2000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const modalContentStyle: React.CSSProperties = {
  background: "#23263a",
  borderRadius: 16,
  padding: 0,
  minWidth: 380,
  maxWidth: 440,
  color: "#fff",
  boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const WithdrawMethods: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginBottom: 24,
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 12,
        }}
      >
        How to Withdraw Funds
      </h3>
      <ol
        style={{
          color: "#d1d5db",
          fontSize: 15,
          marginLeft: 18,
          marginBottom: 16,
        }}
      >
        <li>Enter the amount you wish to withdraw.</li>
        <li>Select an agent by location or name to process your withdrawal.</li>
        <li>
          Your request will be sent to the agent for approval and handling.
        </li>
        <li>Track your withdrawal status in the history table below.</li>
      </ol>
      {!showForm && (
        <button
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 28px",
            fontWeight: 700,
            fontSize: 16,
            cursor: "pointer",
          }}
          onClick={() => setShowForm(true)}
        >
          Start Withdrawal
        </button>
      )}
      {showForm && (
        <div style={modalBackdropStyle}>
          <div style={modalContentStyle}>
            <button
              onClick={() => setShowForm(false)}
              style={{
                position: "absolute",
                top: 18,
                right: 24,
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: 26,
                cursor: "pointer",
                zIndex: 10,
              }}
              aria-label="Close"
            >
              &times;
            </button>
            <div style={{ padding: 24, width: "100%" }}>
              <WithdrawForm />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WithdrawMethods;
