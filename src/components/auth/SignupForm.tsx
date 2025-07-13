import React, { useState } from "react";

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

const SignupForm: React.FC = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [inputFocus, setInputFocus] = useState<string | null>(null);
  const [buttonHover, setButtonHover] = useState(false);
  const [googleHover, setGoogleHover] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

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
        <input
          type="password"
          name="password"
          placeholder="Password"
          style={inputFocus === "password" ? inputFocusStyle : inputStyle}
          value={form.password}
          onChange={handleChange}
          onFocus={() => setInputFocus("password")}
          onBlur={() => setInputFocus(null)}
        />
      </div>
      <button
        type="submit"
        style={buttonHover ? buttonHoverStyle : buttonStyle}
        onMouseOver={() => setButtonHover(true)}
        onMouseOut={() => setButtonHover(false)}
      >
        Sign up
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
