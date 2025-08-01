import React, { useState } from "react";
import { Link, User, AlertCircle, CheckCircle } from "lucide-react";
import {
  parseProfileLink,
  getUserSuggestions,
  ProfileLinkData,
} from "../../utils/profileLinkUtils";
import OtpModal from "../admin-common/OtpModal";

const TransferForm: React.FC = () => {
  const [amount, setAmount] = useState("");
  const [profileLink, setProfileLink] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [showVipModal, setShowVipModal] = useState(false);
  const [parsedRecipient, setParsedRecipient] =
    useState<ProfileLinkData | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<
    Array<{ id: string; name: string; email: string }>
  >([]);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [otpLoading, setOtpLoading] = useState(false);

  const handleProfileLinkChange = (value: string) => {
    setProfileLink(value);

    if (value.trim()) {
      const parsed = parseProfileLink(value);
      setParsedRecipient(parsed);

      // Show suggestions
      const userSuggestions = getUserSuggestions(value);
      setSuggestions(userSuggestions);
      setShowSuggestions(userSuggestions.length > 0);
    } else {
      setParsedRecipient(null);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    const fullProfileLink = `https://platform.com/profile/${user.id}`;
    setProfileLink(fullProfileLink);
    setParsedRecipient({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      isValid: true,
    });
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!parsedRecipient?.isValid) {
      alert("Please enter a valid profile link");
      return;
    }

    if (Number(amount) > 10000000) {
      setShowVipModal(true);
      return;
    }

    setShowOtpModal(true);
    setOtpError(undefined);
  };

  const handleOtpConfirm = (otp: string) => {
    setOtpLoading(true);
    setTimeout(() => {
      if (otp === "123456") {
        setShowOtpModal(false);
        setOtpLoading(false);
        setOtpError(undefined);
        alert(`Transfer submitted to ${parsedRecipient?.userName}!`);
        setAmount("");
        setProfileLink("");
        setNote("");
        setParsedRecipient(null);
      } else {
        setOtpError("Invalid OTP. Try 123456 for demo.");
        setOtpLoading(false);
      }
    }, 1200);
  };

  return (
    <div
      style={{
        background: "#23263a",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
        marginBottom: 24,
        maxWidth: 420,
      }}
    >
      <h3
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 18,
        }}
      >
        Transfer Funds
      </h3>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Amount (RWF)
          </label>
          <input
            type="number"
            min={1000}
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
            }}
          />
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Recipient Profile Link
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              value={profileLink}
              onChange={(e) => handleProfileLinkChange(e.target.value)}
              placeholder="Enter profile link"
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: `1.5px solid ${
                  parsedRecipient?.isValid === false && profileLink.trim()
                    ? "#ef4444"
                    : parsedRecipient?.isValid === true
                    ? "#10b981"
                    : "#334155"
                }`,
                background: "#181c2f",
                color: "#fff",
                fontSize: 16,
                paddingLeft: 40,
              }}
            />
            <Link
              size={18}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#94a3b8",
              }}
            />
            {parsedRecipient?.isValid === true && (
              <CheckCircle
                size={18}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#10b981",
                }}
              />
            )}
            {parsedRecipient?.isValid === false && profileLink.trim() && (
              <AlertCircle
                size={18}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#ef4444",
                }}
              />
            )}
          </div>

          {/* Recipient Info Display */}
          {parsedRecipient?.isValid && (
            <div
              style={{
                background: "#10b98120",
                border: "1px solid #10b98140",
                borderRadius: 8,
                padding: "12px 16px",
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <User size={16} color="#10b981" />
              <div>
                <div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
                  {parsedRecipient.userName}
                </div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>
                  {parsedRecipient.userEmail}
                </div>
              </div>
            </div>
          )}

          {/* Suggestions Dropdown */}
          {showSuggestions && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                background: "#1e293b",
                border: "1px solid #334155",
                borderRadius: 8,
                maxHeight: 200,
                overflowY: "auto",
                zIndex: 1000,
                marginTop: 4,
              }}
            >
              {suggestions.map((user) => (
                <div
                  key={user.id}
                  onClick={() => handleSuggestionClick(user)}
                  style={{
                    padding: "12px 16px",
                    cursor: "pointer",
                    borderBottom: "1px solid #334155",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#334155";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <User size={16} color="#60a5fa" />
                  <div>
                    <div style={{ color: "#fff", fontSize: 14 }}>
                      {user.name}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>
                      {user.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          <label
            style={{
              color: "#94a3b8",
              fontWeight: 500,
              marginBottom: 6,
              display: "block",
            }}
          >
            Note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note (optional)"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: "1.5px solid #334155",
              background: "#181c2f",
              color: "#fff",
              fontSize: 16,
            }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontWeight: 700,
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8,
          }}
        >
          {loading ? "Transferring..." : "Transfer"}
        </button>
      </form>
      {showVipModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShowVipModal(false)}
        >
          <div
            style={{
              background: "#23263a",
              color: "#fff",
              borderRadius: 12,
              padding: 32,
              minWidth: 320,
              boxShadow: "0 4px 32px #0004",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              VIP Room Suggestion
            </div>
            <div style={{ color: "#fff", fontSize: 15, marginBottom: 18 }}>
              Your transfer amount exceeds 10,000,000 RWF.
              <br />
              For large transactions, we recommend using the <b>VIP Room</b> for
              higher limits and priority processing.
              <br />
              Would you like to visit the VIP Room page?
            </div>
            <button
              style={{
                padding: "8px 24px",
                borderRadius: 8,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                marginRight: 8,
              }}
              onClick={() => (window.location.href = "/user/vip-room")}
            >
              Go to VIP Room
            </button>
            <button
              style={{
                padding: "8px 24px",
                borderRadius: 8,
                background: "#334155",
                color: "#fff",
                border: "none",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
              onClick={() => setShowVipModal(false)}
            >
              Continue Anyway
            </button>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => {
            setShowOtpModal(false);
            setOtpError(undefined);
            setOtpLoading(false);
          }}
          loading={otpLoading}
          error={otpError}
        />
      )}
    </div>
  );
};

export default TransferForm;
