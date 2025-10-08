import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/auth";
import { fetchAgentInviteDetails } from "../api/agent";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const RegisterAgent: React.FC = () => {
  const [searchParams] = useSearchParams();
  const agentId = searchParams.get("agentId");
  const token = searchParams.get("token");
  const [loading, setLoading] = useState(false);
  const [inviteLoading, setInviteLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  type Agent = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    isVerified: boolean;
    isEmailVerified: boolean;
    isBanned: boolean;
    _id: string;
    createdAt: string;
    updatedAt: string;
    profileShareId?: string;
    wallet?: string;
  };
  const [agent, setAgent] = useState<Agent | null>(null);
  const navigate = useNavigate();

  // Registration form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAutoFilled, setIsAutoFilled] = useState(false);

  // Fetch invite details on component mount
  useEffect(() => {
    const fetchInviteDetails = async () => {
      if (!agentId || !token) return;

      setInviteLoading(true);
      try {
        const inviteDetails = await fetchAgentInviteDetails(agentId, token);
        setEmail(inviteDetails.email);
        setPhone(inviteDetails.phone);
        setIsAutoFilled(true);
      } catch (err) {
        console.error("Failed to fetch invite details:", err);
      } finally {
        setInviteLoading(false);
      }
    };

    fetchInviteDetails();
  }, [agentId, token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post(
        `/api/auth/register-agent`,
        {
          firstName,
          lastName,
          email,
          phone,
          password,
        },
        {
          params: { agentId, token },
        }
      );
      if (res.data.success) {
        setAgent(res.data.data);
        setSuccess(true);
        setTimeout(() => {
          navigate("/auth/login");
        }, 2000); // Redirect after 2 seconds
      } else {
        setError(res.data.message || "Registration failed.");
      }
    } catch (err: unknown) {
      console.error("Agent registration error:", err);
      let message = "Registration failed.";
      if (typeof err === "object" && err && "response" in err) {
        // @ts-expect-error: dynamic error shape from axios
        if (err.response?.data?.message) message = err.response.data.message;
      } else if (err instanceof Error) {
        message = err.message;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "#181c2f",
        minHeight: "100vh",
        color: "#fff",
        padding: 32,
      }}
    >
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>
        Agent Registration
      </h2>
      {error && (
        <div style={{ color: "#ef4444", marginBottom: 16 }}>{error}</div>
      )}
      {success ? (
        <div>
          <div style={{ color: "#10b981", marginBottom: 16 }}>
            Agent registered successfully!
          </div>
          <div style={{ marginBottom: 24 }}>
            <b>Name:</b> {agent?.firstName || "-"} {agent?.lastName || "-"}
            <br />
            <b>Email:</b> {agent?.email || "-"}
            <br />
            <b>Phone:</b> {agent?.phone || "-"}
            <br />
            <b>Role:</b> {agent?.role || "-"}
            <br />
            <b>Profile Share ID:</b> {agent?.profileShareId || "-"}
            <br />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
          {inviteLoading && (
            <div style={{ color: "#94a3b8", marginBottom: 16, fontSize: 14 }}>
              Loading invite details...
            </div>
          )}
          <div style={{ marginBottom: 12 }}>
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#23263a",
                color: "#fff",
                fontSize: 16,
                marginBottom: 8,
              }}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: "#23263a",
                color: "#fff",
                fontSize: 16,
                marginBottom: 8,
              }}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isAutoFilled}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: isAutoFilled ? "#1e293b" : "#23263a",
                color: isAutoFilled ? "#64748b" : "#fff",
                fontSize: 16,
                marginBottom: 8,
                cursor: isAutoFilled ? "not-allowed" : "text",
              }}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              disabled={isAutoFilled}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 6,
                border: "1px solid #334155",
                background: isAutoFilled ? "#1e293b" : "#23263a",
                color: isAutoFilled ? "#64748b" : "#fff",
                fontSize: 16,
                marginBottom: 8,
                cursor: isAutoFilled ? "not-allowed" : "text",
              }}
            />
            <div style={{ position: "relative", marginBottom: 8 }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "10px 48px 10px 10px",
                  borderRadius: 6,
                  border: "1px solid #334155",
                  background: "#23263a",
                  color: "#fff",
                  fontSize: 16,
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#64748b",
                  cursor: "pointer",
                  padding: 4,
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "10px 24px",
              background: loading ? "#334155" : "#3b82f6",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      )}
      {/* Fallback UI if nothing else renders */}
      {!error && !success && !loading && (
        <div style={{ color: "#94a3b8", marginTop: 32 }}>
          Please complete your registration to activate your account.
        </div>
      )}
    </div>
  );
};

export default RegisterAgent;
