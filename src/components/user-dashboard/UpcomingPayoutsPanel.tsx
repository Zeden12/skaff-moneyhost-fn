import React from "react";
import { getUpcomingPayouts } from "../../api/wallet";
import { useQuery } from "@tanstack/react-query";

interface Payout {
  investment: string;
  amount: number;
  date: string;
}

const UpcomingPayoutsPanel: React.FC = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["upcomingPayouts"],
    queryFn: getUpcomingPayouts,
  });

  const payouts = data?.success ? data.data : [];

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
        Upcoming Payouts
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
          {isLoading ? "–" : payouts.length}
        </span>
      </h3>
      <table style={{ width: "100%", color: "#d1d5db", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ color: "#94a3b8", fontWeight: 500, fontSize: 14 }}>
            <th style={{ textAlign: "left", padding: 8 }}>Investment</th>
            <th style={{ textAlign: "right", padding: 8 }}>Amount</th>
            <th style={{ textAlign: "center", padding: 8 }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <tr>
              <td colSpan={3} style={{ padding: 8, textAlign: "center" }}>
                Loading upcoming payouts...
              </td>
            </tr>
          )}
          {isError && (
            <tr>
              <td colSpan={3} style={{ padding: 8, textAlign: "center", color: "#f87171" }}>
                Failed to load upcoming payouts.
              </td>
            </tr>
          )}
          {!isLoading && !isError && payouts.length === 0 && (
            <tr>
              <td colSpan={3} style={{ padding: 8, textAlign: "center" }}>
                No upcoming payouts.
              </td>
            </tr>
          )}
          {!isLoading && !isError && payouts.map((p: Payout, i: number) => (
            <tr key={i} style={{ borderTop: "1px solid #334155" }}>
              <td style={{ padding: 8 }}>{p.investment}</td>
              <td style={{ padding: 8, textAlign: "right" }}>
                {p.amount.toLocaleString()} RWF
              </td>
              <td style={{ padding: 8, textAlign: "center" }}>{p.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UpcomingPayoutsPanel;
