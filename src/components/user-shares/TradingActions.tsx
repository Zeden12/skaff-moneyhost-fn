import React, { useState } from "react";

const BUTTON_STYLE = {
  padding: "10px 28px",
  borderRadius: 8,
  border: "none",
  fontWeight: 600,
  fontSize: 16,
  cursor: "pointer",
  marginRight: 16,
  transition: "background 0.2s, color 0.2s",
};

const DISABLED_STYLE = {
  background: "#334155",
  color: "#94a3b8",
  cursor: "not-allowed",
};

const ENABLE_BUY_STYLE = {
  background: "#22c55e",
  color: "#fff",
};

const ENABLE_SELL_STYLE = {
  background: "#ef4444",
  color: "#fff",
};

const MODAL_OVERLAY_STYLE = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.4)",
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const MODAL_STYLE = {
  background: "#23263a",
  color: "#fff",
  borderRadius: 12,
  padding: 32,
  minWidth: 320,
  boxShadow: "0 4px 32px #0004",
  textAlign: "center" as const,
};

const TradingActions: React.FC = () => {
  // Possible values: "buy", "sell", "closed"
  const [tradingStatus, setTradingStatus] = useState<"buy" | "sell" | "closed">(
    "buy"
  );

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        width: "100%",
        maxWidth: 480,
        margin: "0 auto 32px auto",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
      }}
    >
      <div style={{ color: "#94a3b8", fontSize: 15, marginBottom: 4 }}>
        Trading Status:{" "}
        <b
          style={{
            color:
              tradingStatus === "buy"
                ? "#22c55e"
                : tradingStatus === "sell"
                ? "#ef4444"
                : "#94a3b8",
          }}
        >
          {tradingStatus.toUpperCase()}
        </b>
      </div>
      {tradingStatus === "closed" && (
        <div style={{ color: "#ef4444", fontSize: 15, marginTop: 8 }}>
          Trading is currently closed. Please wait for the next cycle.
        </div>
      )}
      {/* Demo controls for switching status (remove in prod) */}
      <div style={{ marginTop: 18, display: "flex", gap: 8 }}>
        <button
          style={{ ...BUTTON_STYLE, background: "#334155", color: "#fff" }}
          onClick={() => setTradingStatus("buy")}
        >
          Set BUY
        </button>
        <button
          style={{ ...BUTTON_STYLE, background: "#334155", color: "#fff" }}
          onClick={() => setTradingStatus("sell")}
        >
          Set SELL
        </button>
        <button
          style={{ ...BUTTON_STYLE, background: "#334155", color: "#fff" }}
          onClick={() => setTradingStatus("closed")}
        >
          Set CLOSED
        </button>
      </div>
    </div>
  );
};

export default TradingActions;
