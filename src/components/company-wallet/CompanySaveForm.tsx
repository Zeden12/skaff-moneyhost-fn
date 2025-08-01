import React, { useState } from "react";
import { PiggyBank, Lock, AlertCircle, CheckCircle } from "lucide-react";
import OtpModal from "../admin-common/OtpModal";

const mockWalletData = {
  availableBalance: 2500000,
  savingsBalance: 800000,
};

const CompanySaveForm: React.FC = () => {
  const [formData, setFormData] = useState({
    amount: "",
    lockPeriod: "30", // days
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    } else if (Number(formData.amount) > mockWalletData.availableBalance) {
      newErrors.amount = `Amount cannot exceed ${formatCurrency(
        mockWalletData.availableBalance
      )}`;
    }

    if (!formData.lockPeriod || Number(formData.lockPeriod) < 30) {
      newErrors.lockPeriod = "Minimum lock period is 30 days";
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
    console.log("Save confirmed with OTP:", otp);
    console.log("Save data:", formData);

    // Simulate successful save
    setTimeout(() => {
      setShowOtpModal(false);
      setFormData({ amount: "", lockPeriod: "30", notes: "" });
      alert(
        `Successfully saved ${formatCurrency(Number(formData.amount))} for ${
          formData.lockPeriod
        } days!`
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

  const calculateInterest = (amount: number, days: number) => {
    const annualRate = 0.05; // 5% annual interest
    const dailyRate = annualRate / 365;
    return amount * dailyRate * days;
  };

  const estimatedInterest = calculateInterest(
    Number(formData.amount) || 0,
    Number(formData.lockPeriod) || 30
  );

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
            background: "#f59e0b20",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #f59e0b40",
          }}
        >
          <PiggyBank size={24} color="#f59e0b" />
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
            Save Funds
          </h3>
          <p
            style={{
              color: "#94a3b8",
              fontSize: 14,
              margin: 0,
            }}
          >
            Transfer funds to savings account to earn interest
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
              Amount to Save
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="number"
                min="1"
                max={mockWalletData.availableBalance}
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
              Available: {formatCurrency(mockWalletData.availableBalance)}
            </div>
          </div>

          {/* Lock Period */}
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
              Lock Period (Days)
            </label>
            <select
              value={formData.lockPeriod}
              onChange={(e) =>
                setFormData({ ...formData, lockPeriod: e.target.value })
              }
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 8,
                border: `1px solid ${
                  errors.lockPeriod ? "#ef4444" : "#334155"
                }`,
                background: "#0f172a",
                color: "#fff",
                fontSize: 16,
                outline: "none",
              }}
            >
              <option value="30">30 days</option>
              <option value="60">60 days</option>
              <option value="90">90 days</option>
              <option value="180">180 days</option>
              <option value="365">365 days</option>
            </select>
            {errors.lockPeriod && (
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
                {errors.lockPeriod}
              </div>
            )}
          </div>

          {/* Savings Info */}
          {formData.amount && (
            <div
              style={{
                background: "#f59e0b20",
                border: "1px solid #f59e0b40",
                borderRadius: 8,
                padding: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <Lock size={16} color="#f59e0b" />
                <span
                  style={{
                    color: "#f59e0b",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  Savings Details
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#94a3b8",
                      fontSize: 12,
                      marginBottom: 2,
                    }}
                  >
                    Lock Period
                  </div>
                  <div
                    style={{
                      color: "#fff",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {formData.lockPeriod} days
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      color: "#94a3b8",
                      fontSize: 12,
                      marginBottom: 2,
                    }}
                  >
                    Estimated Interest
                  </div>
                  <div
                    style={{
                      color: "#10b981",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    +{formatCurrency(estimatedInterest)}
                  </div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 8,
                  padding: "8px 12px",
                  background: "#f59e0b10",
                  borderRadius: 6,
                  border: "1px solid #f59e0b30",
                }}
              >
                <div
                  style={{
                    color: "#f59e0b",
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  ⚠️ Funds will be locked for {formData.lockPeriod} days and
                  cannot be withdrawn early
                </div>
              </div>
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
              placeholder="Add any notes about this savings..."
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
                <PiggyBank size={18} />
                Save Funds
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
          title="Confirm Savings"
          message={`Enter OTP to confirm saving ${formatCurrency(
            Number(formData.amount)
          )} for ${formData.lockPeriod} days`}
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

export default CompanySaveForm;
