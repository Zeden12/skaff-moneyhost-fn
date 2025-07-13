import React from "react";

type Investment = {
  id: string;
  company: string;
  sharesBought: number;
  value: number;
  date: string;
};

type Investor = {
  name: string;
  email: string;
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
          borderRadius: 12,
          padding: 32,
          minWidth: 340,
          color: "#fff",
          maxWidth: 480,
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          position: "relative",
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
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
          Investor Details
        </h2>
        <div style={{ marginBottom: 10 }}>
          <b>Name:</b> {investor.name}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Email:</b> {investor.email}
        </div>
        <div style={{ marginBottom: 18, fontWeight: 600 }}>Investments:</div>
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
            {investor.investments.map((inv) => (
              <tr
                key={inv.id}
                style={{ borderTop: "1px solid #334155", color: "#d1d5db" }}
              >
                <td style={{ padding: 8 }}>{inv.company}</td>
                <td style={{ padding: 8, textAlign: "right" }}>
                  {inv.sharesBought}
                </td>
                <td style={{ padding: 8, textAlign: "right" }}>
                  ${inv.value.toLocaleString()}
                </td>
                <td style={{ padding: 8, textAlign: "right" }}>{inv.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvestorDetailModal;
