import React, { useState, useEffect } from "react";
import OtpModal from "../admin-common/OtpModal";
import { getActiveAgents } from "../../api/agent";
import { submitWithdrawal } from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import { toast } from "sonner";
import { AlertCircle, TrendingDown } from "lucide-react";

const CompanyWithdrawForm: React.FC = () => {
  const [amount, setAmount] = useState("");
  const [agents, setAgents] = useState<
    { _id: string; branchName: string; email: string; user: string }[]
  >([]);
  const [selectedAgent, setSelectedAgent] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  useEffect(() => {
    getActiveAgents()
      .then(setAgents)
      .catch(() => toast.error("Failed to load agents"));
  }, []);

  const validate = () => {
    if (!amount || Number(amount) <= 0) {
      setErrorMsg("Please enter a valid amount");
      toast.error("Please enter a valid amount");
      return false;
    }
    if (!selectedAgent) {
      setErrorMsg("Please select an agent");
      toast.error("Please select an agent");
      return false;
    }
    setErrorMsg(undefined);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await generateOtp("withdrawal");
      setShowOtpModal(true);
    } catch {
      setErrorMsg("Failed to generate OTP");
      toast.error("Failed to generate OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500 }}>
      <h3 style={{ color: "#fff", marginBottom: 16 }}>Withdraw Funds</h3>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 16 }}
      >
        <div>
          <label
            style={{
              color: "#94a3b8",
              marginBottom: 4,
              display: "block",
            }}
          >
            Amount
          </label>
          <input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#fff",
            }}
          />
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              marginBottom: 4,
              display: "block",
            }}
          >
            Select Agent
          </label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "#fff",
            }}
          >
            <option value="" disabled>
              Choose an agent
            </option>
            {agents.map((a) => (
              <option key={a._id} value={a.user}>
                {a.branchName} - {a.email}
              </option>
            ))}
          </select>
        </div>
        {errorMsg && (
          <div style={{ color: "#ef4444" }}>
            <AlertCircle size={12} style={{ marginRight: 4 }} />
            {errorMsg}
          </div>
        )}
        <button
          disabled={loading}
          type="submit"
          style={{
            padding: 10,
            borderRadius: 6,
            background: "#2563eb",
            color: "#fff",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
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
      </form>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          loading={otpLoading}
          error={otpError}
          onClose={() => {
            setShowOtpModal(false);
            setOtpError(undefined);
          }}
          onConfirm={async (otp) => {
            setOtpLoading(true);
            try {
              await verifyOtp("withdrawal", otp);
              await submitWithdrawal(Number(amount), selectedAgent);
              toast.success(`Withdrawal of ${amount} submitted successfully!`);
              setAmount("");
              setSelectedAgent("");
              setShowOtpModal(false);
            } catch {
              setOtpError("Invalid or expired OTP");
              toast.error("Invalid or expired OTP");
            } finally {
              setOtpLoading(false);
            }
          }}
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
