import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getActiveInvestments, ActiveInvestmentsResponse } from "../../api/wallet";

const ActiveInvestmentsPanel: React.FC = () => {
  const { data, isLoading, isError } = useQuery<ActiveInvestmentsResponse>(
    ["activeInvestments"],
    getActiveInvestments
  );
  const investments = data?.success ? data.data : [];

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        marginBottom: 24,
        border: "1px solid #334155",
      }}
    >
      <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
        Active Investments
        <span
          style={{
            display: "inline-block",
            padding: "2px 10px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            background: "#1e40af",
            color: "#fff",
            marginLeft: 8,
          }}
        >
          {isLoading ? "–" : investments.length}
        </span>
      </h3>
      <table style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 14 }}>
            <th style={{ textAlign: "left", padding: 8 }}>Company</th>
            <th style={{ textAlign: "right", padding: 8 }}>Shares</th>
            <th style={{ textAlign: "right", padding: 8 }}>Price/Share</th>
            <th style={{ textAlign: "center", padding: 8 }}>Next Payout</th>
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <tr>
              <td colSpan={4} style={{ padding: 8, textAlign: "center" }}>
                Loading active investments...
              </td>
            </tr>
          )}
          {isError && (
            <tr>
              <td colSpan={4} style={{ padding: 8, textAlign: "center", color: "#f87171" }}>
                Failed to load active investments.
              </td>
            </tr>
          )}
          {!isLoading && !isError && investments.length === 0 && (
            <tr>
              <td colSpan={4} style={{ padding: 8, textAlign: "center" }}>
                No active investments.
              </td>
            </tr>
          )}
          {!isLoading && !isError && investments.map((inv, i) => (
            <tr key={i} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{inv.company}</td>
              <td style={{ padding: 8, textAlign: "right" }}>{inv.shares}</td>
              <td style={{ padding: 8, textAlign: "right" }}>
                {inv.price.toLocaleString()} RWF
              </td>
              <td style={{ padding: 8, textAlign: "center" }}>{inv.nextPayout}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ActiveInvestmentsPanel;
