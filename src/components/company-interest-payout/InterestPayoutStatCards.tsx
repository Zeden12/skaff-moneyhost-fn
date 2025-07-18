import React from "react";
import dayjs from "dayjs";
import { PiggyBank, ReceiptText, Users, Send } from "lucide-react";

type Props = {
  nextPayoutDate: string;
  totalInterestDue: number;
  investorsAffected: number;
  lastPayout: { date: string; amount: number };
  onTriggerPayout?: () => void;
  allowManualPayout?: boolean;
};

const InterestPayoutStatCards: React.FC<Props> = ({
  nextPayoutDate,
  totalInterestDue,
  investorsAffected,
  lastPayout,
  onTriggerPayout,
  allowManualPayout,
}) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 24,
        marginBottom: 8,
      }}
    >
      <div
        style={{
          background: "#23263a",
          borderRadius: 14,
          padding: 20,
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <PiggyBank size={28} style={{ marginBottom: 8, color: "#38bdf8" }} />
        <div style={{ fontWeight: 600, fontSize: 13, color: "#cbd5e1" }}>
          Next Payout Date
        </div>
        <div style={{ fontSize: 16 }}>
          {dayjs(nextPayoutDate).format("YYYY-MM-DD")}
        </div>
      </div>
      <div
        style={{
          background: "#23263a",
          borderRadius: 14,
          padding: 20,
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <ReceiptText size={28} style={{ marginBottom: 8, color: "#fbbf24" }} />
        <div style={{ fontWeight: 600, fontSize: 13, color: "#cbd5e1" }}>
          Total Interest Due
        </div>
        <div style={{ fontSize: 16 }}>
          RWF {totalInterestDue.toLocaleString()}
        </div>
      </div>
      <div
        style={{
          background: "#23263a",
          borderRadius: 14,
          padding: 20,
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <Users size={28} style={{ marginBottom: 8, color: "#34d399" }} />
        <div style={{ fontWeight: 600, fontSize: 13, color: "#cbd5e1" }}>
          Investors Affected
        </div>
        <div style={{ fontSize: 16 }}>{investorsAffected}</div>
      </div>
      <div
        style={{
          background: "#23263a",
          borderRadius: 14,
          padding: 20,
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          position: "relative",
        }}
      >
        <Send size={28} style={{ marginBottom: 8, color: "#818cf8" }} />
        <div style={{ fontWeight: 600, fontSize: 13, color: "#cbd5e1" }}>
          Last Payout Done
        </div>
        <div style={{ fontSize: 16 }}>
          {dayjs(lastPayout.date).format("YYYY-MM-DD")}
        </div>
        <div style={{ fontSize: 13, color: "#94a3b8" }}>
          RWF {lastPayout.amount.toLocaleString()}
        </div>
        {allowManualPayout && onTriggerPayout && (
          <button
            onClick={onTriggerPayout}
            style={{
              position: "absolute",
              right: 16,
              bottom: 16,
              padding: "6px 16px",
              borderRadius: 8,
              border: "none",
              background: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              marginTop: 10,
            }}
          >
            Trigger Payout Now
          </button>
        )}
      </div>
    </div>
  );
};

export default InterestPayoutStatCards;
