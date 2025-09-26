import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { validateResetToken, resetPassword } from "../../api/auth";
import { Eye, EyeOff } from "lucide-react";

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

const linkStyle = {
  color: "#2563eb",
  textDecoration: "none",
  fontSize: 14,
  textAlign: "center" as const,
  display: "block",
};

const ResetPassword: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [verifyingToken, setVerifyingToken] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [tokenValid, setTokenValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Verify token on component mount
  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setError("Invalid reset link");
        setVerifyingToken(false);
        return;
      }

      try {
        await validateResetToken(token);
        setTokenValid(true);
      } catch (err: any) {
        console.error('Token verification error:', err);
        setError(err.response?.data?.error || 'Invalid or expired reset link');
      } finally {
        setVerifyingToken(false);
      }
    };

    verifyToken();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await resetPassword(token!, password, confirmPassword);
      setSuccess(true);
      
      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/auth/login');
      }, 3000);
    } catch (err: any) {
      console.error('Reset password error:', err);
      setError(err.response?.data?.error || 'Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (verifyingToken) {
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
        <div
          style={{
            width: 400,
            background: "#181c2f",
            borderRadius: 16,
            padding: 32,
            boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            textAlign: "center",
          }}
        >
          <div style={{ color: "#fff", fontSize: 16 }}>
            Verifying reset link...
          </div>
        </div>
      </div>
    );
  }

  if (!tokenValid) {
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
        <div
          style={{
            width: 400,
            background: "#181c2f",
            borderRadius: 16,
            padding: 32,
            boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#ef4444",
              marginBottom: 16,
            }}
          >
            Invalid Reset Link
          </h2>
          <p style={{ color: "#d1d5db", marginBottom: 24 }}>
            {error}
          </p>
          <Link to="/forgot-password" style={linkStyle}>
            Request a new reset link
          </Link>
        </div>
      </div>
    );
  }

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
        
        {success ? (
          <div
            style={{
              color: "#10b981",
              fontWeight: 600,
              fontSize: 16,
              textAlign: "center",
              marginBottom: 16,
            }}
          >
            Password reset successful! Redirecting to login...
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
            <div style={{ position: "relative", marginBottom: 12 }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                style={{
                  width: "100%",
                  padding: "12px 48px 12px 16px",
                  borderRadius: 12,
                  background: "#1e293b",
                  border: "1px solid #334155",
                  color: "#fff",
                  outline: "none",
                  fontSize: 16,
                }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                minLength={6}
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
                disabled={loading}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <div style={{ position: "relative", marginBottom: 12 }}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm New Password"
                style={{
                  width: "100%",
                  padding: "12px 48px 12px 16px",
                  borderRadius: 12,
                  background: "#1e293b",
                  border: "1px solid #334155",
                  color: "#fff",
                  outline: "none",
                  fontSize: 16,
                }}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                disabled={loading}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <button 
              type="submit" 
              style={{
                ...buttonStyle,
                background: loading ? "#64748b" : "#2563eb",
                cursor: loading ? "not-allowed" : "pointer",
              }}
              disabled={loading}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </>
        )}
        
        <Link to="/auth/login" style={linkStyle}>
          Back to Login
        </Link>
      </form>
    </div>
  );
};

export default ResetPassword;
