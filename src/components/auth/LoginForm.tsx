import React, { useState } from "react";
import { Link } from "react-router-dom";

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
const inputFocusStyle = {
  ...inputStyle,
  border: "1px solid #3b82f6",
  boxShadow: "0 0 0 2px #3b82f6",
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
const buttonHoverStyle = {
  ...buttonStyle,
  background: "#1d4ed8",
};
const googleButtonStyle = {
  width: "100%",
  padding: "12px 0",
  borderRadius: 12,
  background: "#fff",
  color: "#0f172a",
  fontWeight: 600,
  fontSize: 16,
  border: "1px solid #e5e7eb",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  marginBottom: 16,
  cursor: "pointer",
  transition: "background 0.2s",
};
const googleButtonHoverStyle = {
  ...googleButtonStyle,
  background: "#f1f5f9",
};

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inputFocus, setInputFocus] = useState<string | null>(null);
  const [buttonHover, setButtonHover] = useState(false);
  const [googleHover, setGoogleHover] = useState(false);

  return (
    <form style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <h2
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: "#fff",
          marginBottom: 8,
        }}
      >
        Welcome back!
      </h2>
      <p style={{ color: "#d1d5db", marginBottom: 24 }}>
        Choose a way to continue
      </p>
      <div style={{ marginBottom: 16 }}>
        <input
          type="email"
          placeholder="Email"
          style={inputFocus === "email" ? inputFocusStyle : inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setInputFocus("email")}
          onBlur={() => setInputFocus(null)}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <input
            type="password"
            placeholder="Password"
            style={inputFocus === "password" ? inputFocusStyle : inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setInputFocus("password")}
            onBlur={() => setInputFocus(null)}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 16,
          }}
        >
          <Link
            to="/auth/forgot-password"
            style={{ color: "#60a5fa", fontSize: 14, textDecoration: "none" }}
            onMouseOver={(e) =>
              (e.currentTarget.style.textDecoration = "underline")
            }
            onMouseOut={(e) => (e.currentTarget.style.textDecoration = "none")}
          >
            Forgot?
          </Link>
        </div>
      </div>
      <button
        type="submit"
        style={buttonHover ? buttonHoverStyle : buttonStyle}
        onMouseOver={() => setButtonHover(true)}
        onMouseOut={() => setButtonHover(false)}
      >
        Log in
      </button>
      <div style={{ display: "flex", alignItems: "center", margin: "16px 0" }}>
        <div style={{ flex: 1, height: 1, background: "#334155" }} />
        <span style={{ margin: "0 8px", color: "#94a3b8", fontSize: 14 }}>
          or
        </span>
        <div style={{ flex: 1, height: 1, background: "#334155" }} />
      </div>
      <button
        type="button"
        style={googleHover ? googleButtonHoverStyle : googleButtonStyle}
        onMouseOver={() => setGoogleHover(true)}
        onMouseOut={() => setGoogleHover(false)}
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          style={{ width: 20, height: 20 }}
        />
        Sign up with Google
      </button>
      <div style={{ textAlign: "center", color: "#94a3b8", fontSize: 14 }}>
        Don't have an account?{" "}
        <a
          href="/auth/signup"
          style={{ color: "#60a5fa", textDecoration: "none" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.textDecoration = "underline")
          }
          onMouseOut={(e) => (e.currentTarget.style.textDecoration = "none")}
        >
          Sign up
        </a>
      </div>
    </form>
  );
};

export default LoginForm;
