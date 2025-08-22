import React from "react";
import { useResponsive } from "../../hooks/useResponsive";

type Investment = {
  companyName: string;
  shares: number;
  amount: number;
  date: string;
};

type Investor = {
  name: string;
  email: string;
  phone: string;
  totalShares: number;
  totalInvestments: number;
  joinDate: string;
  investments: Investment[];
};

type InvestorDetailModalProps = {
  investor: Investor;
  onClose: () => void;
};

const InvestorDetailModal: React.FC<InvestorDetailModalProps> = ({
  investor,
  onClose,
}) => {
  const { isMobile } = useResponsive();
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: isMobile ? 0 : 12,
          padding: isMobile ? 12 : 32,
          minWidth: isMobile ? undefined : 340,
          color: "#fff",
          maxWidth: isMobile ? "100vw" : 480,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
          width: isMobile ? "100vw" : undefined,
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 22,
            cursor: "pointer",
          }}
        >
          &times;
        </button>
        <h2
          style={{
            fontSize: isMobile ? 16 : 22,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          Investor Details
        </h2>
        <div style={{ marginBottom: 10 }}>
          <b>Name:</b> {investor.name}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Email:</b> {investor.email}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Phone:</b> {investor.phone}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Total Shares:</b> {investor.totalShares}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Total Investments:</b> {investor.totalInvestments}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Join Date:</b> {new Date(investor.joinDate).toLocaleDateString()}
        </div>
        <div style={{ marginBottom: 18, fontWeight: 600 }}>Investments:</div>
        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {investor.investments.map((inv, idx) => (
              <div
                key={idx}
                style={{
                  background: "#1e293b",
                  borderRadius: 8,
                  padding: 10,
                  border: "1px solid #334155",
                  marginBottom: 6,
                }}
              >
                <div style={{ color: "#fff", fontWeight: 600 }}>
                  {inv.companyName}
                </div>
                <div style={{ color: "#cbd5e1" }}>Shares: {inv.shares}</div>
                <div style={{ color: "#a78bfa" }}>
                  Amount: ${inv.amount.toLocaleString()}
                </div>
                <div style={{ color: "#cbd5e1" }}>
                  Date: {new Date(inv.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#1e293b",
              borderRadius: 8,
            }}
          >
            <thead>
              <tr style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>
                <th style={{ textAlign: "left", padding: 8 }}>Company</th>
                <th style={{ textAlign: "right", padding: 8 }}>Shares</th>
                <th style={{ textAlign: "right", padding: 8 }}>Amount</th>
                <th style={{ textAlign: "right", padding: 8 }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {investor.investments.map((inv, idx) => (
                <tr
                  key={idx}
                  style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
                >
                  <td style={{ padding: 8 }}>{inv.companyName}</td>
                  <td style={{ padding: 8, textAlign: "right" }}>
                    {inv.shares}
                  </td>
                  <td style={{ padding: 8, textAlign: "right" }}>
                    ${inv.amount.toLocaleString()}
                  </td>
                  <td style={{ padding: 8, textAlign: "right" }}>
                    {new Date(inv.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default InvestorDetailModal;
