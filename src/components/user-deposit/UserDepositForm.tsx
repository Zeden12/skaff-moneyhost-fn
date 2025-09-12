import React, { useState, useEffect } from "react";
import { submitDeposit } from "../../api/deposit";
import { getActiveAgents } from "../../api/agent";
import { toast } from 'sonner';
interface UserDepositFormProps {
  onSubmit?: (amount: number, agentId: string) => void;
  error?: string;
}

const UserDepositForm: React.FC<UserDepositFormProps> = ({
  onSubmit,
  error,
}) => {
  const [amount, setAmount] = useState("");
  const [agents, setAgents] = useState<
    { _id: string; branchName: string; email: string; user: string }[]
  >([]);
  const [selectedAgent, setSelectedAgent] = useState<string>("");
  const [localError, setLocalError] = useState<string | undefined>(undefined);
  const [depositLoading, setDepositLoading] = useState(false);

  // Fetch active agents on mount
  useEffect(() => {
    getActiveAgents()
      .then((data) => {
        setAgents(data);
        // do not auto-select an agent; require user to choose
      })
      .catch((error) => {
        console.log(error)
        setLocalError("Failed to load agents");
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) < 1000) {
      setLocalError("Please enter a valid amount (min 1,000 RWF)");
      return;
    }
    if (!selectedAgent) {
      setLocalError("Please select an agent");
      return;
    }
    setLocalError(undefined);
    setDepositLoading(true);
    try {
      await submitDeposit(Number(amount), selectedAgent);
      toast.success(
        `Deposit of ${amount} RWF to agent submitted successfully!`
      );
      setAmount("");
      setSelectedAgent("");
      if (onSubmit) onSubmit(Number(amount), selectedAgent);
    } catch {
      setLocalError("Failed to submit deposit");
      toast.error("Failed to submit deposit");
    } finally {
      setDepositLoading(false);
    }
  };

  // Removed OTP flow; direct deposit submission

  const isMobile =
    typeof window !== "undefined" ? window.innerWidth <= 600 : false;
  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: isMobile ? 8 : 12,
        padding: isMobile ? 10 : 18,
        border: "1px solid #334155",
        marginBottom: isMobile ? 12 : 24,
        maxWidth: isMobile ? 320 : 420,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: isMobile ? 14 : 18,
          fontWeight: 600,
          marginBottom: isMobile ? 10 : 18,
        }}
      >
        Deposit Funds
      </h3>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: isMobile ? 10 : 18,
        }}
      >
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: isMobile ? 4 : 6,
              display: "block",
              fontSize: isMobile ? 12 : 15,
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
              padding: isMobile ? 6 : 10,
              borderRadius: isMobile ? 6 : 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: isMobile ? 13 : 16,
            }}
          />
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: isMobile ? 4 : 6,
              display: "block",
              fontSize: isMobile ? 12 : 15,
            }}
          >
            Select Agent
          </label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            style={{
              width: "100%",
              padding: isMobile ? 6 : 10,
              borderRadius: isMobile ? 6 : 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: isMobile ? 13 : 16,
            }}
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
        {(localError || error) && (
          <div
            style={{
              color: "#ef4444",
              fontSize: isMobile ? 12 : 14,
              marginTop: -8,
            }}
          >
            {localError || error}
          </div>
        )}
        <button
          type="submit"
          disabled={depositLoading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: isMobile ? 6 : 8,
            padding: isMobile ? "8px 0" : "10px 0",
            fontWeight: 700,
            fontSize: isMobile ? 13 : 16,
            cursor: depositLoading ? "not-allowed" : "pointer",
            marginTop: isMobile ? 6 : 8,
            width: "100%",
          }}
        >
          {depositLoading ? "Processing..." : "Deposit"}
        </button>
      </form>
    </div>
  );
};

export default UserDepositForm;
