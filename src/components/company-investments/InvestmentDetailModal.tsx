import React from "react";
import { X, TrendingUp } from "lucide-react";

type Investment = {
  id: string;
  investor: string;
  email: string;
  shareName: string;
  amountInvested: number;
  sharesOwned: number;
  dateInvested: string;
  interestEarned?: number;
  nextPayout?: string | null;
  status: string;
};

type Props = {
  investment: Investment;
  onClose: () => void;
};

const InvestmentDetailModal: React.FC<Props> = ({ investment, onClose }) => {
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
          minWidth: 340,
          maxWidth: 440,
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
          <TrendingUp size={28} style={{ color: "#fff" }} />
          <span style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>
            Investment Details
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
        {/* Content */}
        <div
          style={{
            padding: 28,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Investor
            </div>
            <div style={{ fontSize: 13 }}>
              {investment.investor}{" "}
              <span style={{ color: "#94a3b8", fontSize: 12 }}>
                ({investment.email})
              </span>
            </div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Share Name
            </div>
            <div style={{ fontSize: 16 }}>{investment.shareName}</div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Amount Invested
            </div>
            <div style={{ fontSize: 16 }}>
              RWF {investment.amountInvested.toLocaleString()}
            </div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Shares Owned
            </div>
            <div style={{ fontSize: 16 }}>{investment.sharesOwned}</div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Date Invested
            </div>
            <div style={{ fontSize: 16 }}>
              {new Date(investment.dateInvested).toLocaleString()}
            </div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Interest Earned
            </div>
            <div style={{ fontSize: 16 }}>
              {investment.interestEarned
                ? `RWF ${investment.interestEarned.toLocaleString()}`
                : "-"}
            </div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Next Payout
            </div>
            <div style={{ fontSize: 16 }}>
              {investment.nextPayout
                ? new Date(investment.nextPayout).toLocaleDateString()
                : "-"}
            </div>
          </div>
          <div>
            <div
              style={{ marginBottom: 10, fontWeight: 600, color: "#cbd5e1" }}
            >
              Status
            </div>
            <div style={{ fontSize: 16, textTransform: "capitalize" }}>
              {investment.status}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentDetailModal;
