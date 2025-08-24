import React from "react";
import { MoreHorizontal } from "lucide-react";

interface PayoutData {
  investmentId: string;
  investor: {
    name: string;
    email: string;
    userId: string;
  };
  nextPayoutDate: string;
  interestAmount: number;
  principalAmount: number;
  sharesOwned: number;
  interestRate: number;
  investmentDuration: number;
  daysUntilPayout: number;
  investmentDate: string;
  lastPayoutDate?: string;
  roundInfo: {
    title: string;
    sharePrice: number;
  };
  globalPeriod: {
    title: string;
  };
}

interface UpcomingPayoutsPanelProps {
  title?: string;
  payouts: PayoutData[];
}

const UpcomingPayoutsPanel: React.FC<UpcomingPayoutsPanelProps> = ({
  title = "Upcoming Interest Payouts",
  payouts,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: "RWF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 16,
        border: "1px solid #334155",
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 16, fontWeight: 600, margin: 0 }}>
          {title}
        </h3>
        <button
          style={{
            color: "#94a3b8",
            background: "transparent",
            border: "none",
            outline: "none",
            padding: 0,
            margin: 0,
            cursor: "pointer",
            borderRadius: 6,
            transition: "color 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <MoreHorizontal style={{ width: 18, height: 18 }} />
        </button>
      </div>

      {payouts.length === 0 ? (
        <div
          style={{ color: "#94a3b8", textAlign: "center", padding: "16px 0" }}
        >
          No upcoming payouts
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 12,
            }}
          >
            <thead>
              <tr style={{ borderBottom: "1px solid #334155" }}>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Investor
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Shares
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Interest Rate
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Next Payout
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "12px 0",
                    color: "#94a3b8",
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                >
                  Amount Due
                </th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout: PayoutData) => (
                <tr
                  key={payout.investmentId}
                  style={{
                    borderBottom: "1px solid #334155",
                    transition: "background 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#334155")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#d1d5db",
                      fontWeight: 500,
                    }}
                  >
                    {payout.investor.name}
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#94a3b8",
                    }}
                  >
                    {payout.sharesOwned.toLocaleString()}
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#10b981",
                      fontWeight: 600,
                    }}
                  >
                    {payout.interestRate}%
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#94a3b8",
                    }}
                  >
                    {formatDate(payout.nextPayoutDate)}
                  </td>
                  <td
                    style={{
                      padding: "12px 0",
                      color: "#f59e0b",
                      fontWeight: 600,
                      textAlign: "right",
                    }}
                  >
                    {formatCurrency(payout.interestAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {payouts.length > 0 && (
        <div
          style={{
            marginTop: 16,
            paddingTop: 16,
            borderTop: "1px solid #334155",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ color: "#94a3b8", fontSize: 14 }}>
            Showing {payouts.length} upcoming payouts
          </div>
          <button
            style={{
              color: "#2563eb",
              background: "transparent",
              border: "none",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              padding: "4px 8px",
              borderRadius: 6,
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#1e3a8a")}
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            View All Payouts
          </button>
        </div>
      )}
    </div>
  );
};

export default UpcomingPayoutsPanel;
