import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logIn } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";
import { Eye, EyeOff } from "lucide-react";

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

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { setUser, resetSessionTimer } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inputFocus, setInputFocus] = useState<string | null>(null);
  const [buttonHover, setButtonHover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { user } = await logIn({ email, password });
      // Set user in context
      setUser(user);
      // Start session timer
      resetSessionTimer();
      // Show a welcome toast on successful login
      showSuccessToast(`Logged in successfully${user.lastName ? `, ${user.lastName}` : ''}!`);
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.role === 'agent') {
        navigate('/agent/dashboard');
      } else if (user.role === 'company') {
        navigate('/company/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (err: any) {
     // Show error toast on login failure
      showErrorToast(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}
    >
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
            position: "relative",
            marginBottom: 12,
          }}
        >
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            style={{
              ...inputFocus === "password" ? inputFocusStyle : inputStyle,
              paddingRight: 48,
              marginBottom: 0,
            }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setInputFocus("password")}
            onBlur={() => setInputFocus(null)}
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
        disabled={loading}
        style={buttonHover ? buttonHoverStyle : buttonStyle}
        onMouseOver={() => setButtonHover(true)}
        onMouseOut={() => setButtonHover(false)}
      >
        {loading ? "Logging in..." : "Log in"}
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
