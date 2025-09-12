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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-40">
      <div className="relative bg-slate-800 rounded-lg px-4 py-4 w-full max-w-xs text-white shadow-xl text-xs">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-lg hover:text-green-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-base font-bold mb-2">Create Agent</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Branch Name"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              required
              className="w-full px-2 py-2 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-2"
            />
            {error && <div className="text-red-500 mb-2">{error}</div>}
            {successMsg && (
              <div className="text-green-500 mb-2">{successMsg}</div>
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-2 py-2 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-2"
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="w-full px-2 py-2 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-2"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full px-2 py-2 rounded border border-slate-700 bg-slate-900 text-white text-xs"
            />
          </div>
          <div className="flex gap-2 justify-end mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-2 py-1 bg-slate-700 text-white rounded font-medium text-xs hover:bg-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-2 py-1 rounded font-medium text-xs text-white ${
                loading
                  ? "bg-slate-700 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 cursor-pointer"
              }`}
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
