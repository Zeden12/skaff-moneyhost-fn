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

  // Responsive values
  const isMobile = window.innerWidth <= 600;
  const cardPadding = isMobile ? 10 : 16;
  const cardRadius = 10;
  const fontSize = isMobile ? 13 : 15;
  const thFontSize = isMobile ? 12 : 14;
  const tdPadding = isMobile ? 6 : 10;
  const titleFontSize = isMobile ? 15 : 18;
  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: cardRadius,
        padding: cardPadding,
        marginBottom: isMobile ? 12 : 20,
        border: "1px solid #334155",
        width: "100%",
        maxWidth: "100%",
        overflowX: "auto",
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: titleFontSize,
          fontWeight: 600,
          marginBottom: isMobile ? 10 : 16,
        }}
      >
        Upcoming Payouts
        <span
          style={{
            display: "inline-block",
            padding: isMobile ? "2px 7px" : "2px 10px",
            borderRadius: 8,
            fontSize: thFontSize,
            fontWeight: 600,
            background: "#1e40af",
            color: "#fff",
            marginLeft: 8,
          }}
        >
          {isLoading ? "–" : payouts.length}
        </span>
      </h3>
      <table
        style={{
          width: "100%",
          color: "#d1d5db",
          borderCollapse: "collapse",
          fontSize,
        }}
      >
        <thead>
          <tr
            style={{ color: "#94a3b8", fontWeight: 500, fontSize: thFontSize }}
          >
            <th style={{ textAlign: "left", padding: tdPadding }}>
              Investment
            </th>
            <th style={{ textAlign: "right", padding: tdPadding }}>Amount</th>
            <th style={{ textAlign: "center", padding: tdPadding }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <tr>
              <td
                colSpan={3}
                style={{ padding: tdPadding, textAlign: "center" }}
              >
                Loading upcoming payouts...
              </td>
            </tr>
          )}
          {isError && (
            <tr>
              <td
                colSpan={3}
                style={{
                  padding: tdPadding,
                  textAlign: "center",
                  color: "#f87171",
                }}
              >
                Failed to load upcoming payouts.
              </td>
            </tr>
          )}
          {!isLoading && !isError && payouts.length === 0 && (
            <tr>
              <td
                colSpan={3}
                style={{ padding: tdPadding, textAlign: "center" }}
              >
                No upcoming payouts.
              </td>
            </tr>
          )}
          {!isLoading &&
            !isError &&
            payouts.map((p: Payout, i: number) => (
              <tr key={i} style={{ borderTop: "1px solid #334155" }}>
                <td style={{ padding: tdPadding }}>{p.investment}</td>
                <td style={{ padding: tdPadding, textAlign: "right" }}>
                  {p.amount.toLocaleString()} RWF
                </td>
                <td style={{ padding: tdPadding, textAlign: "center" }}>
                  {p.date}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default UpcomingPayoutsPanel;
