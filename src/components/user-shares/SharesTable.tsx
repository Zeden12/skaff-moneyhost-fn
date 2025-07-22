import React from "react";

const mockShares = [
  { id: "s1", company: "Company A", available: 100, price: 52000, interest: 5 },
  { id: "s2", company: "Company B", available: 80, price: 42000, interest: 4 },
  { id: "s3", company: "Company C", available: 120, price: 63000, interest: 6 },
];

const SharesTable: React.FC<{
  onInvest?: (share: any) => void;
  onView?: (share: any) => void;
}> = ({ onInvest, onView }) => (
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
      Available Shares
    </h3>
    <table
      style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}
    >
      <thead>
        <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 15 }}>
          <th style={{ textAlign: "left", padding: 8 }}>Company</th>
          <th style={{ textAlign: "left", padding: 8 }}>Available</th>
          <th style={{ textAlign: "left", padding: 8 }}>Price/Share</th>
          <th style={{ textAlign: "left", padding: 8 }}>Interest %</th>
          <th style={{ textAlign: "left", padding: 8 }}></th>
        </tr>
      </thead>
      <tbody>
        {mockShares.map((share) => (
          <tr key={share.id} style={{ borderTop: "1px solid #334155" }}>
            <td style={{ padding: 8 }}>{share.company}</td>
            <td style={{ padding: 8 }}>{share.available}</td>
            <td style={{ padding: 8 }}>{share.price.toLocaleString()} RWF</td>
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
                }}
                onClick={() => onInvest && onInvest(share)}
              >
                Invest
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

export default SharesTable;
