import React, { useState } from "react";
import {
  TrendingDown,
  User,
  AlertCircle,
  CheckCircle,
  Wallet,
} from "lucide-react";
import OtpModal from "../admin-common/OtpModal";

const mockAgents = [
  { id: "agent1", name: "Agent Alpha", location: "Kigali, Rwanda" },
  { id: "agent2", name: "Agent Beta", location: "Nairobi, Kenya" },
  { id: "agent3", name: "Agent Gamma", location: "Kampala, Uganda" },
  { id: "agent4", name: "Agent Delta", location: "Dar es Salaam, Tanzania" },
];

const mockWalletData = {
  availableBalance: 2500000,
  savingsBalance: 800000,
};

const CompanyWithdrawForm: React.FC = () => {
  const [formData, setFormData] = useState({
    amount: "",
    agentId: "",
    source: "available", // "available" or "savings"
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const selectedAgent = mockAgents.find(
    (agent) => agent.id === formData.agentId
  );
  const maxAmount =
    formData.source === "available"
      ? mockWalletData.availableBalance
      : mockWalletData.savingsBalance;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    } else if (Number(formData.amount) > maxAmount) {
      newErrors.amount = `Amount cannot exceed ${formatCurrency(maxAmount)}`;
    }

    if (!formData.agentId) {
      newErrors.agentId = "Please select an agent";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setShowOtpModal(true);
    }, 1000);
  };

  const handleOtpConfirm = (otp: string) => {
    console.log("Withdrawal confirmed with OTP:", otp);
    console.log("Withdrawal data:", formData);

    // Simulate successful withdrawal
    setTimeout(() => {
      setShowOtpModal(false);
      setFormData({ amount: "", agentId: "", source: "available", notes: "" });
      alert(
        `Withdrawal of ${formatCurrency(
          Number(formData.amount)
        )} submitted successfully through ${selectedAgent?.name}!`
      );
    }, 1500);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: "#ef444420",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #ef444440",
          }}
        >
          <TrendingDown size={24} color="#ef4444" />
        </div>
        <div>
          <h3
            style={{
              color: "#fff",
              fontSize: 20,
              fontWeight: 600,
              margin: "0 0 4px 0",
            }}
          >
            Withdraw Funds
          </h3>
          <p
            style={{
              color: "#94a3b8",
              fontSize: 14,
              margin: 0,
            }}
          >
            Withdraw funds through an approved agent
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Source Selection */}
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontSize: 14,
                fontWeight: 500,
                marginBottom: 8,
                display: "block",
              }}
            >
              Withdraw From
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, source: "available" })
                }
                style={{
                  padding: "16px",
                  borderRadius: 8,
                  border: `2px solid ${
                    formData.source === "available" ? "#2563eb" : "#334155"
                  }`,
                  background:
                    formData.source === "available" ? "#2563eb20" : "#0f172a",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Wallet
                  size={20}
                  color={
                    formData.source === "available" ? "#2563eb" : "#94a3b8"
                  }
                />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    Available Balance
                  </div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>
                    {formatCurrency(mockWalletData.availableBalance)}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, source: "savings" })}
                style={{
                  padding: "16px",
                  borderRadius: 8,
                  border: `2px solid ${
                    formData.source === "savings" ? "#2563eb" : "#334155"
                  }`,
                  background:
                    formData.source === "savings" ? "#2563eb20" : "#0f172a",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Wallet
                  size={20}
                  color={formData.source === "savings" ? "#2563eb" : "#94a3b8"}
                />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    Savings Balance
                  </div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>
                    {formatCurrency(mockWalletData.savingsBalance)}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontSize: 14,
                fontWeight: 500,
                marginBottom: 8,
                display: "block",
              }}
            >
              Amount to Withdraw
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="number"
                min="1"
                max={maxAmount}
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                placeholder="Enter amount"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  borderRadius: 8,
                  border: `1px solid ${errors.amount ? "#ef4444" : "#334155"}`,
                  background: "#0f172a",
                  color: "#fff",
                  fontSize: 16,
                  outline: "none",
                }}
              />
              {formData.amount && (
                <div
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#94a3b8",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  {formatCurrency(Number(formData.amount) || 0)}
                </div>
              )}
            </div>
            {errors.amount && (
              <div
                style={{
                  color: "#ef4444",
                  fontSize: 12,
                  marginTop: 4,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <AlertCircle size={12} />
                {errors.amount}
              </div>
            )}
            <div
              style={{
                color: "#94a3b8",
                fontSize: 12,
                marginTop: 4,
              }}
            >
              Maximum: {formatCurrency(maxAmount)}
            </div>
          </div>

          {/* Agent Selection */}
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontSize: 14,
                fontWeight: 500,
                marginBottom: 8,
                display: "block",
              }}
            >
              Select Agent
            </label>
            <select
              value={formData.agentId}
              onChange={(e) =>
                setFormData({ ...formData, agentId: e.target.value })
              }
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 8,
                border: `1px solid ${errors.agentId ? "#ef4444" : "#334155"}`,
                background: "#0f172a",
                color: "#fff",
                fontSize: 16,
                outline: "none",
              }}
            >
              <option value="">Choose an agent</option>
              {mockAgents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name} - {agent.location}
                </option>
              ))}
            </select>
            {errors.agentId && (
              <div
                style={{
                  color: "#ef4444",
                  fontSize: 12,
                  marginTop: 4,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <AlertCircle size={12} />
                {errors.agentId}
              </div>
            )}
          </div>

          {/* Selected Agent Info */}
          {selectedAgent && (
            <div
              style={{
                background: "#ef444420",
                border: "1px solid #ef444440",
                borderRadius: 8,
                padding: "16px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#ef4444",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User size={20} color="#fff" />
              </div>
              <div>
                <div
                  style={{
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 2,
                  }}
                >
                  {selectedAgent.name}
                </div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                  }}
                >
                  {selectedAgent.location}
                </div>
              </div>
              <CheckCircle
                size={20}
                color="#ef4444"
                style={{ marginLeft: "auto" }}
              />
            </div>
          )}

          {/* Notes */}
          <div>
            <label
              style={{
                color: "#94a3b8",
                fontSize: 14,
                fontWeight: 500,
                marginBottom: 8,
                display: "block",
              }}
            >
              Notes (Optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="Add any notes about this withdrawal..."
              rows={3}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 8,
                border: "1px solid #334155",
                background: "#0f172a",
                color: "#fff",
                fontSize: 16,
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "14px 24px",
              fontSize: 16,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginTop: 8,
            }}
          >
            {loading ? (
              <>
                <div
                  style={{
                    width: 16,
                    height: 16,
                    border: "2px solid #fff",
                    borderTop: "2px solid transparent",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                  }}
                />
                Processing...
              </>
            ) : (
              <>
                <TrendingDown size={18} />
                Withdraw
              </>
            )}
          </button>
        </div>
      </form>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
          title="Confirm Withdrawal"
          message={`Enter OTP to confirm withdrawal of ${formatCurrency(
            Number(formData.amount)
          )} from ${
            formData.source === "available" ? "Available Balance" : "Savings"
          } through ${selectedAgent?.name}`}
        />
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default CompanyWithdrawForm;
