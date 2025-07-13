import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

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

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Invalid or missing reset token.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitted(true);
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
          Reset Password
        </h2>
        <p style={{ color: "#d1d5db", marginBottom: 24 }}>
          Enter your new password below.
        </p>
        {error && (
          <div style={{ color: "#ef4444", fontWeight: 600, marginBottom: 12 }}>
            {error}
          </div>
        )}
        {submitted ? (
          <div
            style={{
              color: "#10b981",
              fontWeight: 600,
              fontSize: 16,
              textAlign: "center",
            }}
          >
            Your password has been reset! You can now log in with your new
            password.
          </div>
        ) : (
          <>
            <input
              type="password"
              placeholder="New password"
              style={inputStyle}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm new password"
              style={inputStyle}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              style={{
                ...buttonStyle,
                minHeight: 44,
                minWidth: 44,
                fontSize: 16,
                borderRadius: 8,
                width: "100%",
                maxWidth: 400,
                margin: "0 auto",
                display: "block",
              }}
            >
              Reset Password
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default ResetPassword;
