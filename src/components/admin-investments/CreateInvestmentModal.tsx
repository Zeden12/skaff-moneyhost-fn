import React, { useState } from "react";
import { useResponsive } from "../../hooks/useResponsive";
import { Investment } from "../../types/Investment";

type CreateInvestmentModalProps = {
  onCreate: (investment: Investment) => void;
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
      companyName: investor,
      shares: 1, // Default or add a field for shares
      amount: value,
      date,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-40">
      <div
        className={
          isMobile
            ? "relative bg-slate-800 rounded-none px-3 py-2 w-full max-w-full text-white shadow-xl text-xs"
            : "relative bg-slate-800 rounded-lg px-6 py-6 w-full max-w-md text-white shadow-xl text-sm"
        }
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-lg hover:text-green-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-base font-bold mb-2">Create Investment</h2>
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
