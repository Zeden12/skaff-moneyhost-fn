import React, { useState } from "react";
import { signUp } from "@/api/auth";
import { useNavigate } from "react-router-dom";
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

const SignupForm: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [inputFocus, setInputFocus] = useState<string | null>(null);
  const [buttonHover, setButtonHover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
  await signUp(form);
  showSuccessToast('Account created successfully! Please log in to continue.');
  navigate("/auth/login");
    } catch (err: any) {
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
        Welcome, Let's get you started
      </h2>
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          style={inputFocus === "firstName" ? inputFocusStyle : inputStyle}
          value={form.firstName}
          onChange={handleChange}
          onFocus={() => setInputFocus("firstName")}
          onBlur={() => setInputFocus(null)}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          style={inputFocus === "lastName" ? inputFocusStyle : inputStyle}
          value={form.lastName}
          onChange={handleChange}
          onFocus={() => setInputFocus("lastName")}
          onBlur={() => setInputFocus(null)}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          style={inputFocus === "email" ? inputFocusStyle : inputStyle}
          value={form.email}
          onChange={handleChange}
          onFocus={() => setInputFocus("email")}
          onBlur={() => setInputFocus(null)}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          style={inputFocus === "phone" ? inputFocusStyle : inputStyle}
          value={form.phone}
          onChange={handleChange}
          onFocus={() => setInputFocus("phone")}
          onBlur={() => setInputFocus(null)}
        />
        <div style={{ position: "relative", marginBottom: 12 }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            style={{
              ...inputFocus === "password" ? inputFocusStyle : inputStyle,
              paddingRight: 48,
              marginBottom: 0,
            }}
            value={form.password}
            onChange={handleChange}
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
      </div>
      <button
        type="submit"
        disabled={loading}
        style={buttonHover ? buttonHoverStyle : buttonStyle}
        onMouseOver={() => setButtonHover(true)}
        onMouseOut={() => setButtonHover(false)}
      >
        {loading ? "Signing up..." : "Sign up"}
      </button>
      <div style={{ textAlign: "center", color: "#94a3b8", fontSize: 14 }}>
        Already have an account?{" "}
        <a
          href="/auth/login"
          style={{ color: "#60a5fa", textDecoration: "none" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.textDecoration = "underline")
          }
          onMouseOut={(e) => (e.currentTarget.style.textDecoration = "none")}
        >
          Log in
        </a>
      </div>
    </form>
  );
};

export default SignupForm;
