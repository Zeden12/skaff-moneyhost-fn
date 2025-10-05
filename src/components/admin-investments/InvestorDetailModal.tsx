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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-transparent bg-opacity-40">
      <div
        className={
          isMobile
            ? "relative bg-slate-800 rounded-none px-3 py-2 w-full max-w-full text-white shadow-xl text-xs"
            : "relative bg-slate-800 rounded-lg px-6 py-6 w-full max-w-lg text-white shadow-xl text-sm"
        }
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-lg hover:text-green-400 focus:outline-none"
        >
          &times;
        </button>
        <h2
          className={
            isMobile ? "text-base font-bold mb-2" : "text-lg font-bold mb-3"
          }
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
                    RWF {inv.amount.toLocaleString()}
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
