import React, { useState } from "react";
import TransferForm from "./TransferForm";
import { getUserProfileByShareId } from "../../api/profileByShareId";
import { UserProfile } from "../../types/UserProfile";

const TransferButtonWithModal: React.FC = () => {
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [shareId, setShareId] = useState("");

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const handleGetProfile = async () => {
    setProfileLoading(true);
    setProfileError(null);
    setProfile(null);
    try {
      const res = await getUserProfileByShareId(shareId);
      if (res.success && res.data) {
        setProfile(res.data);
      } else {
        setProfileError(res.message || "Failed to fetch profile");
      }
    } catch (err: unknown) {
      type ErrorResponse = {
        response?: {
          data?: {
            message?: string;
          };
        };
      };
      const error = err as ErrorResponse;
      if (error.response?.data?.message) {
        setProfileError(error.response.data.message);
      } else {
        setProfileError("Failed to fetch profile");
      }
    }
    setProfileLoading(false);
  };

  return (
    <>
      <div style={{ display: "flex", gap: 16 }}>
        <button
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            fontWeight: 700,
            fontSize: 16,
            cursor: "pointer",
          }}
          onClick={() => setTransferModalOpen(true)}
        >
          Transfer
        </button>
        <button
          style={{
            background: "#10b981",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            fontWeight: 700,
            fontSize: 16,
            cursor: "pointer",
          }}
          onClick={() => setProfileModalOpen(true)}
        >
          Get User Profile
        </button>
      </div>
      {transferModalOpen && (
        <TransferForm
          open={transferModalOpen}
          onClose={() => setTransferModalOpen(false)}
        />
      )}
      {profileModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#23263a",
              borderRadius: 12,
              padding: 32,
              minWidth: 350,
              color: "#fff",
              boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
              position: "relative",
            }}
          >
            <button
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: 22,
                cursor: "pointer",
              }}
              onClick={() => {
                setProfileModalOpen(false);
                setShareId("");
                setProfile(null);
                setProfileError(null);
              }}
            >
              &times;
            </button>
            <h2 style={{ marginBottom: 18 }}>Enter Share ID</h2>
            <input
              type="text"
              value={shareId}
              onChange={(e) => setShareId(e.target.value)}
              placeholder="Share ID (e.g. ME385TQHCF7UJL)"
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #334155",
                fontSize: 15,
                background: "#181c2f",
                color: "#fff",
                width: "100%",
                marginBottom: 16,
              }}
            />
            <button
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "8px 18px",
                fontWeight: 600,
                fontSize: 15,
                cursor: profileLoading || !shareId ? "not-allowed" : "pointer",
                width: "100%",
                marginBottom: 16,
              }}
              onClick={handleGetProfile}
              disabled={profileLoading || !shareId}
            >
              {profileLoading ? "Loading..." : "Fetch Profile"}
            </button>
            {profile && (
              <div style={{ marginTop: 12 }}>
                <div>
                  <b>Name:</b> {profile.firstName} {profile.lastName}
                </div>
                <div>
                  <b>Email:</b> {profile.email}
                </div>
                <div>
                  <b>Share ID:</b> {profile.profileShareId}
                </div>
              </div>
            )}
            {profileError && (
              <div style={{ marginTop: 12, color: "#ef4444" }}>
                {profileError}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default TransferButtonWithModal;
