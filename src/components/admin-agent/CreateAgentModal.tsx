import React, { useState } from "react";
import { createAgent } from "../../api/agent";

export type AgentCreate = {
  branchName: string;
  location: string;
  email: string;
  phone: string;
};

export type CreateAgentModalProps = {
  onCreate: (agent: AgentCreate) => Promise<void>;
  onClose: () => void;
};

const CreateAgentModal: React.FC<CreateAgentModalProps> = ({
  onCreate,
  onClose,
}) => {
  const [branchName, setBranchName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!branchName || !email || !location || !phone) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    try {
      const agentPayload = {
        branchName,
        location,
        email,
        phone,
      };
      const res = await createAgent(agentPayload);
      if (res.success) {
        setSuccessMsg(res.message || "Agent created successfully.");
        setTimeout(() => {
          onCreate(res);
        }, 2000);
      } else {
        setError(res.message || "Failed to create agent");
      }
      onCreate(res);
    } catch (err: unknown) {
      let errorMsg = "Failed to create agent";
      if (typeof err === "object" && err !== null && "response" in err) {
        const response = (err as { response?: { data?: { message?: string } } })
          .response;
        if (response?.data?.message) {
          errorMsg = response.data.message;
          if (
            typeof errorMsg === "string" &&
            errorMsg.toLowerCase().includes("email") &&
            errorMsg.toLowerCase().includes("exist")
          ) {
            errorMsg = "This email is already registered in the platform.";
          }
        }
      } else if (err instanceof Error) {
        errorMsg = err.message;
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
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
          padding: 24,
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
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          &times;
        </button>
        <h2 style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>
          Create Agent
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <input
              type="text"
              placeholder="Branch Name"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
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
            />

            {error && (
              <div style={{ color: "#ef4444", marginBottom: 10 }}>{error}</div>
            )}
            {successMsg && (
              <div style={{ color: "#10b981", marginBottom: 10 }}>
                {successMsg}
              </div>
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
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
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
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
              disabled={loading}
              style={{
                padding: "8px 18px",
                background: loading ? "#334155" : "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAgentModal;
