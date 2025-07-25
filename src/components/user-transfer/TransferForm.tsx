import React, { useState } from "react";

const mockRecipients = [
  { id: "u1", name: "User X" },
  { id: "u2", name: "User Y" },
  { id: "u3", name: "User Z" },
];

const TransferForm: React.FC = () => {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState(mockRecipients[0].id);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(amount) > 10000000) {
      setShowVipModal(true);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Transfer submitted!");
      setAmount("");
      setRecipient(mockRecipients[0].id);
      setNote("");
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
            Recipient
          </label>
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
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
            {mockRecipients.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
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
          }}
        >
          {loading ? "Transferring..." : "Transfer"}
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
              Your transfer amount exceeds 10,000,000 RWF.
              <br />
              For large transactions, we recommend using the <b>VIP Room</b> for
              higher limits and priority processing.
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
    </div>
  );
};

export default TransferForm;
