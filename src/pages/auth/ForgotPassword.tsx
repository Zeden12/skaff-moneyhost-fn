import React, { useState } from "react";
import { forgotPassword } from "../../api/auth";

const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 12,
  background: "#1e293b",
  border: "1px solid #334155",
  color: "#fff",
  outline: "none",
  marginBottom: 12,
  fontSize: 16,
};
const buttonStyle = {
  width: "100%",
  padding: "12px 0",
  borderRadius: 12,
  background: "#2563eb",
  color: "#fff",
  fontWeight: 600,
  fontSize: 16,
  border: "none",
  marginBottom: 16,
  cursor: "pointer",
  transition: "background 0.2s",
};

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      await forgotPassword(email);
      setSubmitted(true);
    } catch (err: any) {
      console.error('Forgot password error:', err);
      setError(err.response?.data?.error || 'Failed to send reset link. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 400,
          background: "#181c2f",
          borderRadius: 16,
          padding: 32,
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
        }}
      >
        <h2
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#fff",
            marginBottom: 8,
          }}
        >
          Forgot Password
        </h2>
        <p style={{ color: "#d1d5db", marginBottom: 24 }}>
          Enter your email address and we'll send you a link to reset your
          password.
        </p>
        {submitted ? (
          <div
            style={{
              color: "#10b981",
              fontWeight: 600,
              fontSize: 16,
              textAlign: "center",
            }}
          >
            If an account with that email exists, a reset link has been sent.
          </div>
        ) : (
          <>
            {error && (
              <div
                style={{
                  color: "#ef4444",
                  fontWeight: 500,
                  fontSize: 14,
                  textAlign: "center",
                  marginBottom: 16,
                  padding: "8px 12px",
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: 8,
                }}
              >
                {error}
              </div>
            )}
            <input
              type="email"
              placeholder="Email"
              style={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
            <button 
              type="submit" 
              style={{
                ...buttonStyle,
                background: loading ? "#64748b" : "#2563eb",
                cursor: loading ? "not-allowed" : "pointer",
              }}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default ForgotPassword;
