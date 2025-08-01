import React, { useState } from "react";
import { useResponsive } from "../../hooks/useResponsive";

type CreateInvestmentModalProps = {
  onCreate: (investment: any) => void;
  onClose: () => void;
};

const CreateInvestmentModal: React.FC<CreateInvestmentModalProps> = ({
  onCreate,
  onClose,
}) => {
  const { isMobile } = useResponsive();
  const [name, setName] = useState("");
  const [investor, setInvestor] = useState("");
  const [value, setValue] = useState(0);
  const [date, setDate] = useState("");
  const [returns, setReturns] = useState(0);
  const [description, setDescription] = useState("");
  const companies = ["Acme Corp", "Globex Inc", "Umbrella LLC"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !investor || !date) return;
    onCreate({
      id: Date.now().toString(),
      name,
      investor,
      value,
      status: "enabled",
      date,
      returns,
      description,
    });
  };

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
          maxWidth: isMobile ? "100vw" : 400,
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
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
          Create Investment
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Investment Name
            </label>
            <input
              type="text"
              placeholder="e.g. Series A Funding"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: isMobile ? 8 : 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: isMobile ? 14 : 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Enter a descriptive name for this investment.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>Investor</label>
            <select
              value={investor}
              onChange={(e) => setInvestor(e.target.value)}
              required
              style={{
                width: "100%",
                padding: isMobile ? 8 : 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: isMobile ? 14 : 16,
                marginBottom: 6,
              }}
            >
              <option value="" disabled>
                Select a company
              </option>
              {companies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Choose the company making this investment.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Value (USD)
            </label>
            <input
              type="number"
              placeholder="e.g. 10000"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              min={0}
              style={{
                width: "100%",
                padding: isMobile ? 8 : 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: isMobile ? 14 : 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Enter the investment amount in USD.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              style={{
                width: "100%",
                padding: isMobile ? 8 : 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: isMobile ? 14 : 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Date of the investment.
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Returns (%)
            </label>
            <input
              type="number"
              placeholder="e.g. 5"
              value={returns}
              onChange={(e) => setReturns(Number(e.target.value))}
              min={0}
              style={{
                width: "100%",
                padding: isMobile ? 8 : 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: isMobile ? 14 : 16,
                marginBottom: 6,
              }}
            />
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
              Expected return percentage (annualized).
            </div>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Description
            </label>
            <textarea
              placeholder="Optional: Add details about this investment."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: "100%",
                padding: isMobile ? 8 : 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: isMobile ? 14 : 16,
                marginBottom: 10,
                minHeight: 60,
                resize: "vertical",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              gap: isMobile ? 8 : 16,
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: isMobile ? "6px 14px" : "8px 18px",
                background: "#334155",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: isMobile ? "6px 14px" : "8px 18px",
                background: "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInvestmentModal;
