import React from "react";
import { X } from "lucide-react";

type Plan = {
  duration: string;
  rate: number;
};

type Share = {
  id: string;
  company: string;
  plans: Plan[];
};

type ViewPlansModalProps = {
  share: Share;
  onClose: () => void;
};

const ViewPlansModal: React.FC<ViewPlansModalProps> = ({ share, onClose }) => {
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
          minWidth: 400,
          maxWidth: 500,
          color: "#fff",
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
            color: "#94a3b8",
            fontSize: 24,
            cursor: "pointer",
            padding: 4,
          }}
        >
          <X size={20} />
        </button>

        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
          Investment Plans
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: 24, fontSize: 14 }}>
          {share.company}
        </p>

        <div style={{ marginBottom: 24 }}>
          {share.plans.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                color: "#94a3b8",
                padding: 32,
                fontStyle: "italic",
              }}
            >
              No investment plans available
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {share.plans.map((plan, index) => (
                <div
                  key={index}
                  style={{
                    background: "#181c2f",
                    borderRadius: 8,
                    padding: 16,
                    border: "1px solid #334155",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>
                      {plan.duration
                        .replace("m", " months")
                        .replace("y", " year(s)")}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>
                      Duration
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontWeight: 600,
                        color: "#10b981",
                        fontSize: 16,
                      }}
                    >
                      {plan.rate}%
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>
                      Interest Rate
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              padding: "8px 24px",
              background: "#334155",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewPlansModal;
