import React from "react";

// Accepts shares with plans array, not interest


type Plan = { duration: string; rate: number };
type Share = { id: string; company: string; available: number; price: number; plans: Plan[] };

const SharesTable: React.FC<{
  data: Share[];
  onInvest?: (share: Share & { selectedPlan: Plan }) => void;
  onView?: (share: Share) => void;
}> = ({ data = [], onInvest, onView }) => (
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
          <th style={{ textAlign: "right", padding: 12 }}>
            Plan
          </th>
          <th style={{ textAlign: "left", padding: 8 }}></th>
        </tr>
      </thead>
      <tbody>
        {(typeof data !== 'undefined' ? data : []).map((share) => {
          const [selectedPlanIdx, setSelectedPlanIdx] = React.useState(0);
          return (
            <tr key={share.id} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{share.company}</td>
              <td style={{ padding: 8 }}>{share.available}</td>
              <td style={{ padding: 8 }}>{share.price.toLocaleString()} RWF</td>
              <td style={{ padding: 8 }}>
  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
    <label style={{ color: "#60a5fa", fontWeight: 600, fontSize: 14, marginBottom: 2 }}>
      Select Plan:
    </label>
    <select
      style={{
        background: "#23263a",
        color: "#60a5fa",
        border: "1.5px solid #60a5fa",
        borderRadius: 8,
        padding: "8px 18px",
        fontWeight: 700,
        fontSize: 15,
        cursor: "pointer",
        minWidth: 180,
      }}
      value={selectedPlanIdx}
      onChange={e => setSelectedPlanIdx(Number(e.target.value))}
    >
      {share.plans.map((plan, idx) => (
        <option key={idx} value={idx} style={{ padding: 8 }}>
          {plan.duration} @ {plan.rate}%
        </option>
      ))}
    </select>
    <div style={{ marginTop: 4, width: "100%" }}>
      {share.plans.map((plan, idx) => (
        <div
          key={idx}
          style={{
            background: idx === selectedPlanIdx ? "#334155" : "#23263a",
            color: idx === selectedPlanIdx ? "#fff" : "#60a5fa",
            borderRadius: 6,
            padding: "4px 10px",
            fontSize: 13,
            marginBottom: 2,
            border: idx === selectedPlanIdx ? "1.5px solid #60a5fa" : "1px solid #334155",
            fontWeight: idx === selectedPlanIdx ? 700 : 500,
            transition: "all 0.2s",
            display: "inline-block"
          }}
        >
          {plan.duration} @ {plan.rate}%
        </div>
      ))}
    </div>
  </div>
</td>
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
                  onClick={() => onInvest && onInvest({ ...share, selectedPlan: share.plans[selectedPlanIdx] })}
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
          );
        })}
      </tbody>
    </table>
  </div>
);

export default SharesTable;
