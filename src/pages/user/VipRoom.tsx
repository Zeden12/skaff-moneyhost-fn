import React, { useState } from "react";

import { VipSummary, VipLog } from "../../types/VipRoom";

const mockSummary: VipSummary = {
  investmentTotal: 12000000,
  interestEarned: 1800000,
  plan: "Gold Tier",
  nextPayout: "Sept 30, 2025",
};
const mockLogs: VipLog[] = [
  {
    type: "Investment",
    desc: "Invested 5,000,000 RWF in Company A",
    date: "2025-06-10",
  },
  {
    type: "Payout",
    desc: "Received VIP interest payout 300,000 RWF",
    date: "2025-05-30",
  },
  {
    type: "Transfer",
    desc: "Transferred 2,000,000 RWF to Bank",
    date: "2025-05-15",
  },
];

const VipRoom: React.FC = () => {
  // isVip: true if user is approved VIP
  const [isVip, setIsVip] = useState(false);
  // vipRequestStatus: 'none' | 'pending' | 'approved'
  const [vipRequestStatus, setVipRequestStatus] = useState<
    "none" | "pending" | "approved"
  >("none");

  // Handle VIP request
  const handleRequestVip = () => {
    // In real app, call POST /vip/request
    setVipRequestStatus("pending");
  };

  // Pre-approval (not VIP)
  if (!isVip) {
    return (
      <div style={{ padding: 32, minHeight: "80vh", background: "#181c2f" }}>
        <h1
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          VIP Room
        </h1>
        {/* Benefits Section */}
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 24,
            marginBottom: 28,
            border: "1px solid #334155",
          }}
        >
          <div
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 10,
            }}
          >
            The VIP Room offers higher transaction limits, faster interest
            payouts, and exclusive investment opportunities.
          </div>
          <ul
            style={{
              color: "#cbd5e1",
              fontSize: 16,
              margin: 0,
              padding: 0,
              listStyle: "none",
            }}
          >
            <li style={{ marginBottom: 8 }}>
              💸 <b>Higher withdrawal/transfer limits</b>
            </li>
            <li style={{ marginBottom: 8 }}>
              📈 <b>Access to exclusive shares</b>
            </li>
            <li style={{ marginBottom: 8 }}>
              🔔 <b>Priority processing</b>
            </li>
          </ul>
        </div>
        {/* Upgrade Prompt or Pending Status */}
        {vipRequestStatus === "none" && (
          <div
            style={{
              background: "#1e293b",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #334155",
              marginBottom: 24,
              textAlign: "center",
            }}
          >
            <div style={{ color: "#fff", fontSize: 17, marginBottom: 12 }}>
              🚪 <b>Do you want to join the VIP Room?</b>
            </div>
            <div style={{ color: "#94a3b8", fontSize: 15, marginBottom: 18 }}>
              You’ll be able to transfer or withdraw large amounts with ease.
            </div>
            <button
              style={{
                padding: "12px 32px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
              }}
              onClick={handleRequestVip}
            >
              ✅ Request VIP Access
            </button>
          </div>
        )}
        {vipRequestStatus === "pending" && (
          <div
            style={{
              background: "#23263a",
              borderRadius: 12,
              padding: 24,
              border: "1px solid #334155",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#fbbf24",
                fontSize: 18,
                fontWeight: 600,
                marginBottom: 8,
              }}
            >
              ⏳ Your VIP request is pending approval.
            </div>
            <div style={{ color: "#94a3b8", fontSize: 15 }}>
              You will be notified once approved.
            </div>
          </div>
        )}
        {/* Demo controls for switching state (remove in prod) */}
        <div style={{ marginTop: 32, display: "flex", gap: 8 }}>
          <button
            style={{
              padding: "6px 18px",
              borderRadius: 8,
              background: "#334155",
              color: "#fff",
              border: "none",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
            onClick={() => {
              setIsVip(false);
              setVipRequestStatus("none");
            }}
          >
            Set NOT VIP
          </button>
          <button
            style={{
              padding: "6px 18px",
              borderRadius: 8,
              background: "#334155",
              color: "#fff",
              border: "none",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
            onClick={() => {
              setIsVip(false);
              setVipRequestStatus("pending");
            }}
          >
            Set PENDING
          </button>
          <button
            style={{
              padding: "6px 18px",
              borderRadius: 8,
              background: "#334155",
              color: "#fff",
              border: "none",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
            onClick={() => {
              setIsVip(true);
              setVipRequestStatus("approved");
            }}
          >
            Set VIP
          </button>
        </div>
      </div>
    );
  }

  // Approved VIP
  return (
    <div style={{ padding: 32, minHeight: "80vh", background: "#181c2f" }}>
      <h1
        style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        VIP Room{" "}
        <span
          style={{
            marginLeft: 16,
            background: "#22c55e",
            color: "#fff",
            borderRadius: 8,
            padding: "4px 14px",
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          🌟 VIP Member
        </span>
      </h1>
      {/* VIP Summary Section */}
      <div
        style={{ display: "flex", gap: 24, marginBottom: 32, flexWrap: "wrap" }}
      >
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 24,
            minWidth: 180,
            flex: 1,
            border: "1px solid #334155",
          }}
        >
          <div style={{ color: "#94a3b8", fontSize: 15, marginBottom: 6 }}>
            VIP Investment Total
          </div>
          <div style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>
            {mockSummary.investmentTotal.toLocaleString()} RWF
          </div>
        </div>
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 24,
            minWidth: 180,
            flex: 1,
            border: "1px solid #334155",
          }}
        >
          <div style={{ color: "#94a3b8", fontSize: 15, marginBottom: 6 }}>
            VIP Interest Earned
          </div>
          <div style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>
            {mockSummary.interestEarned.toLocaleString()} RWF
          </div>
        </div>
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 24,
            minWidth: 180,
            flex: 1,
            border: "1px solid #334155",
          }}
        >
          <div style={{ color: "#94a3b8", fontSize: 15, marginBottom: 6 }}>
            Current VIP Plan
          </div>
          <div style={{ color: "#fff", fontSize: 20, fontWeight: 600 }}>
            {mockSummary.plan}
          </div>
        </div>
      </div>
      {/* Special Access Panel */}
      <div
        style={{
          background: "#1e293b",
          borderRadius: 12,
          padding: 24,
          marginBottom: 32,
          border: "1px solid #334155",
        }}
      >
        <div
          style={{
            color: "#fff",
            fontSize: 17,
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          🏦 Special Access
        </div>
        <ul
          style={{
            color: "#cbd5e1",
            fontSize: 16,
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          <li style={{ marginBottom: 8 }}>💸 Withdraw large amounts</li>
          <li style={{ marginBottom: 8 }}>💸 Transfer large funds</li>
          <li style={{ marginBottom: 8 }}>📈 Priority share purchasing</li>
        </ul>
      </div>
      {/* Next Interest Cycle */}
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 20,
          marginBottom: 32,
          border: "1px solid #334155",
          color: "#fff",
          fontSize: 16,
        }}
      >
        📅 Next VIP interest payout: <b>{mockSummary.nextPayout}</b>
      </div>
      {/* VIP Activity Logs */}
      <div
        style={{
          background: "#23263a",
          borderRadius: 12,
          padding: 24,
          border: "1px solid #334155",
        }}
      >
        <div
          style={{
            color: "#fff",
            fontSize: 17,
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          📜 VIP Activity Logs
        </div>
        <ul
          style={{
            color: "#cbd5e1",
            fontSize: 15,
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {mockLogs.map((log, idx) => (
            <li key={idx} style={{ marginBottom: 10 }}>
              <span style={{ fontWeight: 600 }}>{log.type}:</span> {log.desc}{" "}
              <span style={{ color: "#94a3b8", fontSize: 14 }}>
                ({log.date})
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* Demo controls for switching state (remove in prod) */}
      <div style={{ marginTop: 32, display: "flex", gap: 8 }}>
        <button
          style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: "#334155",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
          onClick={() => {
            setIsVip(false);
            setVipRequestStatus("none");
          }}
        >
          Set NOT VIP
        </button>
        <button
          style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: "#334155",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
          onClick={() => {
            setIsVip(false);
            setVipRequestStatus("pending");
          }}
        >
          Set PENDING
        </button>
        <button
          style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: "#334155",
            color: "#fff",
            border: "none",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
          }}
          onClick={() => {
            setIsVip(true);
            setVipRequestStatus("approved");
          }}
        >
          Set VIP
        </button>
      </div>
    </div>
  );
};

export default VipRoom;
