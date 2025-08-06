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
  const [plans, setPlans] = useState([
    { duration: '', rate: '' }
  ]);
  const selectedCompany = companies.find((c) => c.id === companyId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyId) return;
    if (!plans.length || plans.some(p => !p.duration || !p.rate)) return;

    const newShare = {
      id: Date.now().toString(),
      companyId,
      sharesToAdd,
      description,
      plans,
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

              {/* Investment Plans Section */}
              <div style={{ margin: '18px 0 10px 0' }}>
                <div style={{ fontWeight: 600, color: '#fff', marginBottom: 6 }}>Investment Plans</div>
                <table style={{ width: '100%', background: '#181c2f', borderRadius: 6, marginBottom: 10 }}>
                  <thead>
                    <tr style={{ color: '#94a3b8', fontSize: 14 }}>
                      <th style={{ padding: 6, textAlign: 'left' }}>Duration</th>
                      <th style={{ padding: 6, textAlign: 'left' }}>Interest Rate (%)</th>
                      <th style={{ padding: 6, textAlign: 'center' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plans.map((plan, idx) => (
                      <tr key={idx}>
                        <td style={{ padding: 6 }}>
                          <select
                            value={plan.duration}
                            onChange={e => {
                              const newPlans = [...plans];
                              newPlans[idx].duration = e.target.value;
                              setPlans(newPlans);
                            }}
                            required
                            style={{
                              width: '100%',
                              padding: 6,
                              borderRadius: 4,
                              border: '1px solid #334155',
                              background: '#23263a',
                              color: '#fff',
                              fontSize: 15,
                            }}
                          >
                            <option value="">Select</option>
                            <option value="3m">3 Months</option>
                            <option value="6m">6 Months</option>
                            <option value="1y">1 Year</option>
                            <option value="2y">2 Years</option>
                          </select>
                        </td>
                        <td style={{ padding: 6 }}>
                          <input
                            type="number"
                            min={0}
                            step={0.01}
                            value={plan.rate}
                            onChange={e => {
                              const newPlans = [...plans];
                              newPlans[idx].rate = e.target.value;
                              setPlans(newPlans);
                            }}
                            placeholder="e.g. 5.5"
                            style={{
                              width: '100%',
                              padding: 6,
                              borderRadius: 4,
                              border: '1px solid #334155',
                              background: '#23263a',
                              color: '#fff',
                              fontSize: 15,
                            }}
                          />
                        </td>
                        <td style={{ padding: 6, textAlign: 'center' }}>
                          <button
                            type="button"
                            onClick={() => setPlans(plans.filter((_, i) => i !== idx))}
                            disabled={plans.length === 1}
                            style={{
                              background: '#ef4444',
                              color: '#fff',
                              border: 'none',
                              borderRadius: 4,
                              padding: '4px 10px',
                              cursor: plans.length === 1 ? 'not-allowed' : 'pointer',
                            }}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button
                  type="button"
                  onClick={() => setPlans([...plans, { duration: '', rate: '' }])}
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    padding: '6px 16px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: 15,
                  }}
                >
                  Add Plan
                </button>
              </div>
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
