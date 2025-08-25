import React, { useState, useEffect } from "react";
import { TrendingUp, User, AlertCircle } from "lucide-react";
import { getActiveAgents } from "../../api/agent";
import { submitDeposit } from "../../api/deposit";
import { toast } from 'sonner';

const CompanyDepositForm: React.FC = () => {
  const [formData, setFormData] = useState({
    amount: "",
    agentId: "",
  });
  const [loading, setLoading] = useState(false);
  const [agents, setAgents] = useState<{ _id: string; branchName: string; email: string; user: string }[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  useEffect(() => {
    getActiveAgents()
      .then(setAgents)
      .catch(() => toast.error('Failed to load agents'));
  }, []);

  const selectedAgent = agents.find((a) => a.user === formData.agentId) || null;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    }

    if (!formData.agentId) {
      newErrors.agentId = "Please select an agent";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    setLoading(true);
    try {
      await submitDeposit(Number(formData.amount), formData.agentId);
      toast.success(`Deposit of RWF ${formData.amount} submitted successfully!`);
      setFormData({ amount: "", agentId: "" });
    } catch {
      toast.error('Failed to submit deposit');
    } finally {
      setLoading(false);
    }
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
            background: "#10b98120",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #10b98140",
          }}
        >
          <TrendingUp size={24} color="#10b981" />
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
            Deposit Funds
          </h3>
          <p
            style={{
              color: "#94a3b8",
              fontSize: 14,
              margin: 0,
            }}
          >
            Deposit funds through an approved agent
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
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
              Amount to Deposit
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="number"
                min="1"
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
              {agents.map((agent) => (
                <option key={agent._id} value={agent.user}>
                  {agent.branchName} - {agent.email}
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
                background: "#10b98120",
                border: "1px solid #10b98140",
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
                  background: "#10b981",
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
                  {selectedAgent.branchName}
                </div>
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: 14,
                  }}
                >
                  {selectedAgent.email}
                </div>
              </div>
            </div>
          )}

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
                <TrendingUp size={18} />
                Deposit
              </>
            )}
          </button>
        </div>
      </form>

      {/* No OTP for company deposit */}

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

export default CompanyDepositForm;
