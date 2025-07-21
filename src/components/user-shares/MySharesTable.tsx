import React from "react";

const mockMyShares = [
  {
    id: "ms1",
    company: "Company A",
    owned: 40,
    invested: 2080000,
    interest: 5,
  },
  {
    id: "ms2",
    company: "Company B",
    owned: 25,
    invested: 1050000,
    interest: 4,
  },
  { id: "ms3", company: "Company C", owned: 15, invested: 945000, interest: 6 },
];

const MySharesTable: React.FC<{
  onSell?: (share: any) => void;
  onView?: (share: any) => void;
}> = ({ onSell, onView }) => (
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
          <th style={{ textAlign: "left", padding: 8 }}>Interest %</th>
          <th style={{ textAlign: "left", padding: 8 }}></th>
        </tr>
      </thead>
      <tbody>
        {mockMyShares.map((share) => (
          <tr key={share.id} style={{ borderTop: "1px solid #334155" }}>
            <td style={{ padding: 8 }}>{share.company}</td>
            <td style={{ padding: 8 }}>{share.owned}</td>
            <td style={{ padding: 8 }}>
              {share.invested.toLocaleString()} RWF
            </td>
            <td style={{ padding: 8 }}>{share.interest}%</td>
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
