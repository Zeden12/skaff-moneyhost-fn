import React, { useState, useEffect } from "react";
import { getActiveAgents } from "../../api/agent";
import { submitWithdrawal } from "../../api/withdrawal";
import { generateOtp, verifyOtp } from "../../api/otp";
import OtpModal from "../../components/admin-common/OtpModal";
import { toast } from "sonner";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";

const WithdrawForm: React.FC = () => {
  const [amount, setAmount] = useState("");
  const [agents, setAgents] = useState<{ _id: string; branchName: string; email: string; user: string }[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(amount) > 10000000) {
      setShowVipModal(true);
      return;
    }
    if (!amount || Number(amount) < 1000) {
      setErrorMsg("Please enter a valid amount (min 1,000 RWF)");
      showErrorToast("Please enter a valid amount (min 1,000 RWF)");
      return;
    }
    if (!selectedAgent) {
      setErrorMsg("Please select an agent");
      showErrorToast("Please select an agent");
      return;
    }
    setErrorMsg(undefined);
    setLoading(true);
    try {
      // generate OTP for withdrawal confirmation
      await generateOtp('withdrawal');
      setShowOtpModal(true);
    } catch {
      setErrorMsg("Failed to generate OTP");
      toast.error("Failed to generate OTP");
    } finally {
      setLoading(false);
    }
  };

  // Fetch agents on mount
  useEffect(() => {
    getActiveAgents()
      .then(setAgents)
      .catch(() => {
        setErrorMsg("Failed to load agents");
        toast.error("Failed to load agents");
      });
  }, []);

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginBottom: 24,
        maxWidth: 420,
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 18,
        }}
      >
        Request Withdrawal
      </h3>
  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
  <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Amount (RWF)
          </label>
          <input
            type="number"
            min={1000}
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
            }}
          />
        </div>
        <div>
          <label style={{ color: "#94a3b8", fontWeight: 500, marginBottom: 6, display: "block" }}>
            Select Agent
          </label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            style={{ width: "100%", padding: 10, borderRadius: 8, border: "1.5px solid #334155", background: "#181c2f", color: "#fff", fontSize: 16 }}
          >
            <option value="" disabled>
              Choose an agent
            </option>
            {agents.map((agent) => (
              <option key={agent._id} value={agent.user}>
                {agent.branchName} - {agent.email}
              </option>
            ))}
          </select>
        </div>
        {errorMsg && <div style={{ color: '#ef4444', marginBottom: 8 }}>{errorMsg}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontWeight: 700,
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8,
            width: "100%",
          }}
        >
          {loading ? "Processing..." : "Withdraw"}
        </button>
      </form>
  {/* OTP flow removed */}
  {/* VIP modal */}
  {showVipModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShowVipModal(false)}
        >
          <div
            style={{
              background: "#23263a",
              color: "#fff",
              borderRadius: 12,
              padding: 32,
              minWidth: 320,
              boxShadow: "0 4px 32px #0004",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              VIP Room Suggestion
            </div>
            <div style={{ color: "#fff", fontSize: 15, marginBottom: 18 }}>
              Your withdrawal amount exceeds 10,000,000 RWF.
              <br />
              For large transactions, we recommend using the <b>VIP Room</b> for
              higher limits and priority processing.
              <br />
              Would you like to visit the VIP Room page?
            </div>
            <button
              style={{
                padding: "8px 24px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                marginRight: 8,
              }}
              onClick={() => (window.location.href = "/user/vip-room")}
            >
              Go to VIP Room
            </button>
            <button
              style={{
                padding: "8px 24px",
                borderRadius: 8,
                background: "#334155",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
              onClick={() => setShowVipModal(false)}
            >
              Continue Anyway
            </button>
          </div>
        </div>
      )}
      {/* OTP confirmation modal */}
      {showOtpModal && (
        <OtpModal
          loading={otpLoading}
          error={otpError}
          onClose={() => {
            setShowOtpModal(false);
            setOtpError(undefined);
          }}
          onConfirm={async (otp: string) => {
            setOtpError(undefined);
            setOtpLoading(true);
            try {
              await verifyOtp('withdrawal', otp);
              // proceed with actual withdrawal
              await submitWithdrawal(Number(amount), selectedAgent);
              toast.success(`Withdrawal of ${amount} RWF confirmed and submitted!`);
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
    </div>
  );
};

export default WithdrawForm;
