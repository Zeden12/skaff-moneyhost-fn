import React from "react";
import { X } from "lucide-react";
import dayjs from "dayjs";

type Investor = {
  id: string;
  name: string;
  amountInvested: number;
  interestRate: number;
  interestPaid: number;
  wallet: string;
  dateCredited: string;
  status: string;
};

type Props = {
  cyclePeriod: string;
  shareName: string;
  investors: Investor[];
  onClose: () => void;
};

const InterestPayoutDetailModal: React.FC<Props> = ({
  cyclePeriod,
  shareName,
  investors,
  onClose,
}) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 16,
          minWidth: 400,
          maxWidth: 600,
          color: "#fff",
          boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
          position: "relative",
          padding: 0,
          width: "100%",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#2563eb",
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            padding: "20px 32px 16px 32px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            position: "relative",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>
            Interest Payout Details
          </span>
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: 14,
              right: 18,
              background: "none",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              padding: 0,
              lineHeight: 1,
            }}
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>
        {/* Info */}
        <div
          style={{
            padding: "18px 32px 0 32px",
            fontSize: 15,
            color: "#cbd5e1",
          }}
        >
          <div style={{ marginBottom: 8 }}>
            <b>Cycle:</b> {cyclePeriod} &nbsp; | &nbsp; <b>Share:</b>{" "}
            {shareName}
          </div>
        </div>
        {/* Table */}
        <div style={{ padding: 32, paddingTop: 12 }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              color: "#fff",
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ background: "#1e293b" }}>
                <th style={{ padding: 8, textAlign: "left" }}>Investor</th>
                <th style={{ padding: 8, textAlign: "right" }}>
                  Amount Invested
                </th>
                <th style={{ padding: 8, textAlign: "right" }}>
                  Interest Rate
                </th>
                <th style={{ padding: 8, textAlign: "right" }}>
                  Interest Paid
                </th>
                <th style={{ padding: 8, textAlign: "left" }}>Wallet</th>
                <th style={{ padding: 8, textAlign: "left" }}>Date Credited</th>
                <th style={{ padding: 8, textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {investors.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      textAlign: "center",
                      padding: 24,
                      color: "#cbd5e1",
                    }}
                  >
                    No investors found.
                  </td>
                </tr>
              ) : (
                investors.map((inv) => (
                  <tr
                    key={inv.id}
                    style={{ borderBottom: "1px solid #334155" }}
                  >
                    <td style={{ padding: 8 }}>{inv.name}</td>
                    <td style={{ padding: 8, textAlign: "right" }}>
                      RWF {inv.amountInvested.toLocaleString()}
                    </td>
                    <td style={{ padding: 8, textAlign: "right" }}>
                      {(inv.interestRate * 100).toFixed(2)}%
                    </td>
                    <td style={{ padding: 8, textAlign: "right" }}>
                      RWF {inv.interestPaid.toLocaleString()}
                    </td>
                    <td style={{ padding: 8 }}>{inv.wallet}</td>
                    <td style={{ padding: 8 }}>
                      {dayjs(inv.dateCredited).format("YYYY-MM-DD")}
                    </td>
                    <td style={{ padding: 8, textTransform: "capitalize" }}>
                      {inv.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InterestPayoutDetailModal;
