import React from "react";

// Accepts shares with plan property (duration, rate), not interest

type MyShare = { id: string; company: string; owned: number; invested: number; plan: { duration: string; rate: number } };

const MySharesTable: React.FC<{
  shares: MyShare[];
  onSell?: (share: MyShare) => void;
  onView?: (share: MyShare) => void;
}> = ({ shares = [], onSell, onView }) => (
  <div
    style={{
      background: "#23263a",
      borderRadius: 12,
      padding: 24,
      border: "1px solid #334155",
    }}
  >
    <h3
      style={{ color: "#fff", fontSize: 18, fontWeight: 600, marginBottom: 18 }}
    >
      My Shares
    </h3>
    <table
      style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}
    >
      <thead>
        <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 15 }}>
          <th style={{ textAlign: "left", padding: 8 }}>Company</th>
          <th style={{ textAlign: "left", padding: 8 }}>Shares Owned</th>
          <th style={{ textAlign: "left", padding: 8 }}>Invested Amount</th>
          <th style={{ textAlign: "left", padding: 8 }}>Plan</th>
          <th style={{ textAlign: "left", padding: 8 }}></th>
        </tr>
      </thead>
      <tbody>
        {(typeof shares !== 'undefined' ? shares : []).map((share) => (
          <tr key={share.id} style={{ borderTop: "1px solid #334155" }}>
            <td style={{ padding: 8 }}>{share.company}</td>
            <td style={{ padding: 8 }}>{share.owned}</td>
            <td style={{ padding: 8 }}>
              {share.invested.toLocaleString()} RWF
            </td>
            <td style={{ padding: 8 }}>{share.plan.duration} @ {share.plan.rate}%</td>
            <td style={{ padding: 8, display: "flex", gap: 8 }}>
              <button
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 18px",
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = "#1e40af")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = "#2563eb")
                }
                onClick={() => onSell && onSell(share)}
              >
                Sell
              </button>
              <button
                style={{
                  background: "#23263a",
                  color: "#60a5fa",
                  border: "1.5px solid #60a5fa",
                  borderRadius: 8,
                  padding: "8px 18px",
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                }}
                onClick={() => onView && onView(share)}
              >
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default MySharesTable;
