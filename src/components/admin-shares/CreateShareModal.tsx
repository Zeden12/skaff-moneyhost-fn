import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type CreateShareModalProps = {
  onCreate: (share: any) => void;
  onClose: () => void;
  companies: Array<{ id: string; name: string; shares: number }>;
};

const CreateShareModal: React.FC<CreateShareModalProps> = ({
  onCreate,
  onClose,
  companies = [],
}) => {
  const [companyId, setCompanyId] = useState("");
  const [sharesToAdd, setSharesToAdd] = useState(0);
  const [description, setDescription] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [shareData, setShareData] = useState<any>(null);
  const selectedCompany = companies.find((c) => c.id === companyId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyId) return;

    const newShare = {
      id: Date.now().toString(),
      companyId,
      sharesToAdd,
      description,
    };

    setShareData(newShare);
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process share creation
    console.log("Share creation confirmed with OTP:", otp);
    console.log("Share data:", shareData);
    onCreate(shareData);
    setShowOtpModal(false);
    setShareData(null);
    onClose();
  };

  return (
    <>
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
            Add Share
          </h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ color: "#94a3b8", fontSize: 14 }}>
                Company Name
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
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {selectedCompany && (
                <div
                  style={{ color: "#64748b", fontSize: 13, marginBottom: 10 }}
                >
                  Current Shares: <b>{selectedCompany.shares}</b>
                </div>
              )}
              <label style={{ color: "#94a3b8", fontSize: 14 }}>
                Number of Shares to Add or Remove
              </label>
              <input
                type="number"
                placeholder="e.g. 100 or -50"
                value={sharesToAdd}
                onChange={(e) => setSharesToAdd(Number(e.target.value))}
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
              <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10 }}>
                Enter a positive number to add shares, or a negative number to
                remove shares.
              </div>
              <label style={{ color: "#94a3b8", fontSize: 14 }}>
                Description
              </label>
              <textarea
                placeholder="Optional: Add details about this share change."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 6,
                  border: "1px solid #334155",
                  background: "#181c2f",
                  color: "#fff",
                  fontSize: 16,
                  marginBottom: 10,
                  minHeight: 60,
                  resize: "vertical",
                }}
              />
            </div>
            <div
              style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}
            >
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
                Add Share
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </>
  );
};

export default CreateShareModal;
