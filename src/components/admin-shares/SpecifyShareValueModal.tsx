import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type Company = {
  id: string;
  name: string;
  shares: number;
};

type SpecifyShareValueModalProps = {
  companies: Company[];
  onSetValue: (data: {
    companyId: string;
    shareValue: number;
    roi: number;
  }) => void;
  onClose: () => void;
};

const defaultCompanies: Company[] = [
  { id: "a", name: "Company A", shares: 1000 },
  { id: "b", name: "Company B", shares: 800 },
  { id: "c", name: "Company C", shares: 1200 },
  { id: "d", name: "Company D", shares: 950 },
  { id: "e", name: "Company E", shares: 1100 },
  { id: "f", name: "Company F", shares: 700 },
  { id: "g", name: "Company G", shares: 600 },
  { id: "h", name: "Company H", shares: 900 },
  { id: "i", name: "Company I", shares: 1050 },
  { id: "j", name: "Company J", shares: 1150 },
];

const SpecifyShareValueModal: React.FC<SpecifyShareValueModalProps> = ({
  companies = defaultCompanies,
  onSetValue,
  onClose,
}) => {
  const [companyId, setCompanyId] = useState("");
  const [shareValue, setShareValue] = useState(0);
  const [roi, setRoi] = useState(0);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [pendingData, setPendingData] = useState<{
    companyId: string;
    shareValue: number;
    roi: number;
  } | null>(null);
  const filteredCompanies = companies.filter((c) => c.shares > 0);
  const selectedCompany = filteredCompanies.find((c) => c.id === companyId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyId) return;
    setPendingData({ companyId, shareValue, roi });
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process share value setting
    console.log("Specify share value confirmed with OTP:", otp);
    if (pendingData) {
      onSetValue(pendingData);
    }
    setShowOtpModal(false);
    setPendingData(null);
    onClose();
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
          borderRadius: 12,
          padding: 32,
          minWidth: 340,
          color: "#fff",
          maxWidth: 400,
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
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
          Specify Share Value
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Select Company
            </label>
            <select
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              required
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 10,
              }}
            >
              <option value="" disabled>
                Select a company
              </option>
              {filteredCompanies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {selectedCompany && (
              <div style={{ color: "#64748b", fontSize: 13, marginBottom: 10 }}>
                Current Shares: <b>{selectedCompany.shares}</b>
              </div>
            )}
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Cost of One Share (RWF)
            </label>
            <input
              type="number"
              placeholder="e.g. 100"
              value={shareValue}
              onChange={(e) => setShareValue(Number(e.target.value))}
              min={0}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                marginBottom: 10,
              }}
            />
            <label style={{ color: "#94a3b8", fontSize: 14 }}>
              Expected Rate (ROI %) After 3 Months
            </label>
            <input
              type="number"
              placeholder="e.g. 5"
              value={roi}
              onChange={(e) => setRoi(Number(e.target.value))}
              min={0}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
              }}
            />
          </div>
          <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "8px 18px",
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
                padding: "8px 18px",
                background: "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Set Value
            </button>
          </div>
        </form>
      </div>
      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </div>
  );
};

export default SpecifyShareValueModal;
