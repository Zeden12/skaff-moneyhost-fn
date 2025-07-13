import React, { useState } from "react";
import OtpModal from "./OtpModal";

type User = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  verificationStatus: "pending" | "verified" | "rejected";
  documents: {
    id: string;
    type: string;
    status: "pending" | "approved" | "rejected";
    url: string;
  }[];
  createdAt: string;
};

type UserVerificationModalProps = {
  user: User;
  onVerify: (userId: string) => void;
  onReject: (userId: string, reason: string) => void;
  onClose: () => void;
};

const UserVerificationModal: React.FC<UserVerificationModalProps> = ({
  user,
  onVerify,
  onReject,
  onClose,
}) => {
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [action, setAction] = useState<"verify" | "reject" | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const handleAction = (actionType: "verify" | "reject") => {
    setAction(actionType);
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process the action
    console.log(`${action} user confirmed with OTP:`, otp);
    console.log("User data:", user);

    if (action === "verify") {
      onVerify(user.id);
    } else if (action === "reject") {
      onReject(user.id, rejectReason);
    }

    setShowOtpModal(false);
    setAction(null);
    setRejectReason("");
    onClose();
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.5)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#23263a",
            borderRadius: 12,
            padding: 32,
            minWidth: 500,
            color: "#fff",
            maxHeight: "80vh",
            overflowY: "auto",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 22,
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
            User Verification
          </h2>

          <div style={{ marginBottom: 20 }}>
            <div style={{ marginBottom: 12 }}>
              <strong>Name:</strong> {user.name}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Email:</strong> {user.email}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Phone:</strong> {user.phoneNumber}
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Status:</strong>
              <span
                style={{
                  color:
                    user.verificationStatus === "pending"
                      ? "#f59e0b"
                      : user.verificationStatus === "verified"
                      ? "#10b981"
                      : "#ef4444",
                  marginLeft: 8,
                  fontWeight: 600,
                }}
              >
                {user.verificationStatus.charAt(0).toUpperCase() +
                  user.verificationStatus.slice(1)}
              </span>
            </div>
            <div style={{ marginBottom: 12 }}>
              <strong>Registered:</strong>{" "}
              {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>

          <h3
            style={{ fontSize: 16, fontWeight: 600, margin: "20px 0 12px 0" }}
          >
            Verification Documents
          </h3>
          <div style={{ marginBottom: 20 }}>
            {user.documents.map((doc) => (
              <div
                key={doc.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1px solid #334155",
                }}
              >
                <span style={{ color: "#d1d5db" }}>{doc.type}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      color:
                        doc.status === "pending"
                          ? "#f59e0b"
                          : doc.status === "approved"
                          ? "#10b981"
                          : "#ef4444",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </span>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#60a5fa",
                      fontSize: 12,
                      textDecoration: "none",
                    }}
                  >
                    View
                  </a>
                </div>
              </div>
            ))}
          </div>

          {user.verificationStatus === "pending" && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ marginBottom: 12 }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: 8,
                    color: "#94a3b8",
                  }}
                >
                  Rejection Reason (if rejecting):
                </label>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Optional: Provide reason for rejection..."
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: "1px solid #334155",
                    background: "#1e293b",
                    color: "#fff",
                    fontSize: 14,
                    minHeight: 60,
                    resize: "vertical",
                  }}
                />
              </div>

              <div
                style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}
              >
                <button
                  onClick={() => handleAction("reject")}
                  style={{
                    padding: "10px 20px",
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Reject
                </button>
                <button
                  onClick={() => handleAction("verify")}
                  style={{
                    padding: "10px 20px",
                    background: "#10b981",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Verify User
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </>
  );
};

export default UserVerificationModal;
