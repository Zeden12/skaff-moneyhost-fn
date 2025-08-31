import React from "react";
import { Wallet, User, Mail, Phone, MapPin } from "lucide-react";
import EditProfileModal from "../admin-common/EditProfileModal";
import { getProfileShareLink } from "../../api/profileShare";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  location?: string;
  balance: number;
  status: "pending" | "approved" | "disabled";
};

type UserProfileModalProps = {
  user: User;
  onClose: () => void;
  canChangePassword?: boolean;
  open?: boolean;
  minimal?: boolean;
};

// Utility Functions
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const validatePassword = (password: string, confirmPassword: string) => {
  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }
  return null;
};

// Component Functions
const createProfileInfoField = (
  icon: React.ReactNode,
  label: string,
  value: string,
  valueColor: string = "#fff"
) => (
  <div>
    <div
      style={{
        color: "#94a3b8",
        fontSize: 14,
        fontWeight: 500,
        marginBottom: 4,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {icon}
      {label}
    </div>
    <div style={{ color: valueColor, fontSize: 16, fontWeight: 700 }}>
      {value}
    </div>
  </div>
);

const createActionButton = (
  text: string,
  onClick: () => void,
  backgroundColor: string,
  disabled: boolean = false
) => (
  <button
    style={{
      background: backgroundColor,
      color: "#fff",
      border: "none",
      borderRadius: 10,
      padding: "14px 32px",
      fontWeight: 700,
      fontSize: 17,
      cursor: disabled ? "not-allowed" : "pointer",
      width: "100%",
      maxWidth: 260,
      boxShadow: "0 1px 4px rgba(60,60,120,0.10)",
      marginBottom: 0,
      opacity: disabled ? 0.7 : 1,
    }}
    onClick={onClick}
    disabled={disabled}
  >
    {text}
  </button>
);

const createInputField = (
  label: string,
  type: string,
  value: string,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  required: boolean = false
) => (
  <div>
    <label
      style={{
        color: "#94a3b8",
        fontSize: 12,
        fontWeight: 500,
        marginBottom: 6,
        display: "block",
      }}
    >
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #334155",
        background: "#1e293b",
        color: "#fff",
        fontSize: 14,
        outline: "none",
      }}
      required={required}
    />
  </div>
);

// Hook Functions
const usePasswordChange = () => {
  const [showChangePass, setShowChangePass] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const validationError = validatePassword(password, confirmPassword);
    if (validationError) {
      setError(validationError);
      return;
    }

    // TODO: Integrate with backend
    setSuccess(true);
    setPassword("");
    setConfirmPassword("");
    setTimeout(() => setShowChangePass(false), 1200);
  };

  return {
    showChangePass,
    setShowChangePass,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    success,
    handleChangePassword,
  };
};

const useProfileShare = () => {
  const [shareLink, setShareLink] = React.useState<string | null>(null);
  const [shareLoading, setShareLoading] = React.useState(false);
  const [shareError, setShareError] = React.useState<string | null>(null);

  const handleGetShareLink = async () => {
    setShareLoading(true);
    setShareError(null);
    try {
      const res = await getProfileShareLink();
      if (res.success && res.data?.shareLink) {
        setShareLink(res.data.shareLink);
      } else {
        setShareError(res.message || "Failed to fetch link");
      }
    } catch (err) {
      if (typeof err === "object" && err !== null && "response" in err) {
        setShareError(
          (err as { response?: { data?: { message?: string } } }).response?.data
            ?.message || "Failed to fetch link"
        );
      } else {
        setShareError("Failed to fetch link");
      }
    }
    setShareLoading(false);
  };

  return {
    shareLink,
    shareLoading,
    shareError,
    handleGetShareLink,
  };
};

// Sub-component Functions
const ProfileHeader = ({ onClose }: { onClose: () => void }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "32px 40px 0 40px",
      borderBottom: "1.5px solid #334155",
      paddingBottom: 24,
    }}
  >
    <div>
      <h2
        style={{
          color: "#fff",
          fontSize: 24,
          fontWeight: 800,
          margin: 0,
          marginBottom: 4,
          letterSpacing: 0.5,
        }}
      >
        My Profile
      </h2>
      <p
        style={{
          color: "#94a3b8",
          fontSize: 14,
          margin: 0,
          fontWeight: 500,
        }}
      >
        Manage your account settings and preferences
      </p>
    </div>
    <button
      onClick={onClose}
      style={{
        background: "transparent",
        border: "none",
        color: "#94a3b8",
        fontSize: 24,
        cursor: "pointer",
        padding: 4,
        borderRadius: 4,
      }}
    >
      ×
    </button>
  </div>
);

const ProfileInfoSection = ({ user }: { user: User }) => {
  const profileFields = [
    {
      icon: <User size={16} />,
      label: "Name",
      value: `${user.firstName} ${user.lastName}`,
      color: "#fff",
    },
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: user.email,
      color: "#60a5fa",
    },
    ...(user.phone
      ? [
          {
            icon: <Phone size={16} />,
            label: "Phone",
            value: user.phone,
            color: "#fff",
          },
        ]
      : []),
    ...(user.location
      ? [
          {
            icon: <MapPin size={16} />,
            label: "Location",
            value: user.location,
            color: "#fff",
          },
        ]
      : []),
    {
      icon: <Wallet size={16} />,
      label: "Account Balance",
      value: formatCurrency(user.balance),
      color: "#10b981",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 22,
        width: "100%",
      }}
    >
      {profileFields.map((field, index) => (
        <div key={index}>
          {createProfileInfoField(
            field.icon,
            field.label,
            field.value,
            field.color
          )}
        </div>
      ))}
    </div>
  );
};

const ActionButtons = ({
  onGetShareLink,
  shareLoading,
  onEditProfile,
  onChangePassword,
  canChangePassword,
}: {
  onGetShareLink: () => void;
  shareLoading: boolean;
  onEditProfile: () => void;
  onChangePassword: () => void;
  canChangePassword: boolean;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 18,
      marginTop: 32,
      width: "100%",
      alignItems: "center",
    }}
  >
    {createActionButton(
      shareLoading ? "Loading..." : "My Profile Link",
      onGetShareLink,
      "#10b981",
      shareLoading
    )}
    {createActionButton("Edit Profile", onEditProfile, "#2563eb")}
    {canChangePassword &&
      createActionButton("Change Password", onChangePassword, "#a78bfa")}
  </div>
);

const ShareLinkDisplay = ({
  shareLink,
  shareError,
}: {
  shareLink: string | null;
  shareError: string | null;
}) => (
  <>
    {shareLink && (
      <div
        style={{
          marginTop: 12,
          color: "#10b981",
          wordBreak: "break-all",
          fontSize: 15,
        }}
      >
        <b>Share Link:</b>{" "}
        <a
          href={shareLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#60a5fa" }}
        >
          {shareLink}
        </a>
      </div>
    )}
    {shareError && (
      <div style={{ marginTop: 12, color: "#ef4444", fontSize: 15 }}>
        {shareError}
      </div>
    )}
  </>
);

const ChangePasswordForm = ({
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  error,
  success,
  onSubmit,
  onCancel,
}: {
  password: string;
  setPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  error: string;
  success: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}) => (
  <div
    style={{
      background: "#0f172a",
      borderRadius: 12,
      padding: 24,
      marginTop: 24,
      border: "1px solid #334155",
      width: "100%",
    }}
  >
    <h4
      style={{
        color: "#fff",
        fontSize: 16,
        fontWeight: 600,
        margin: "0 0 16px 0",
      }}
    >
      Change Password
    </h4>
    <form
      onSubmit={onSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 16 }}
    >
      {createInputField(
        "New Password",
        "password",
        password,
        (e) => setPassword(e.target.value),
        true
      )}
      {createInputField(
        "Confirm Password",
        "password",
        confirmPassword,
        (e) => setConfirmPassword(e.target.value),
        true
      )}

      {error && <div style={{ color: "#ef4444", fontSize: 12 }}>{error}</div>}
      {success && (
        <div style={{ color: "#10b981", fontSize: 12 }}>
          Password changed successfully!
        </div>
      )}
      <div style={{ display: "flex", gap: 12 }}>
        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 18px",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
            flex: 1,
          }}
        >
          Save Password
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{
            background: "#334155",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 18px",
            fontWeight: 600,
            fontSize: 15,
            cursor: "pointer",
            flex: 1,
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
);

// Main Component
const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onClose,
  canChangePassword = true,
  open = true,
  // minimal = false,
}) => {
  const [showEditProfile, setShowEditProfile] = React.useState(false);

  const passwordHook = usePasswordChange();
  const shareHook = useProfileShare();

  React.useEffect(() => {
    if (!open) {
      passwordHook.setShowChangePass(false);
    }
  }, [open, passwordHook]);

  const handleEditProfileSave = () => {
    // TODO: Save logic (mock for now)
    setShowEditProfile(false);
  };

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: 18,
          padding: 0,
          maxWidth: 520,
          width: "100%",
          minHeight: 520,
          maxHeight: "92vh",
          overflow: "hidden",
          border: "1.5px solid #334155",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <ProfileHeader onClose={onClose} />

        <div
          style={{
            padding: "40px 40px 0 40px",
            maxHeight: "calc(92vh - 120px)",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Profile Information */}
          <div
            style={{
              background: "#23263a",
              borderRadius: 14,
              padding: 36,
              marginBottom: 32,
              border: "1.5px solid #334155",
              width: "100%",
              maxWidth: 420,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
            }}
          >
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 700,
                margin: "0 0 18px 0",
                letterSpacing: 0.2,
              }}
            >
              Profile Information
            </h3>

            <ProfileInfoSection user={user} />

            <ActionButtons
              onGetShareLink={shareHook.handleGetShareLink}
              shareLoading={shareHook.shareLoading}
              onEditProfile={() => setShowEditProfile(true)}
              onChangePassword={() => passwordHook.setShowChangePass(true)}
              canChangePassword={canChangePassword}
            />

            <ShareLinkDisplay
              shareLink={shareHook.shareLink}
              shareError={shareHook.shareError}
            />

            {passwordHook.showChangePass && (
              <ChangePasswordForm
                password={passwordHook.password}
                setPassword={passwordHook.setPassword}
                confirmPassword={passwordHook.confirmPassword}
                setConfirmPassword={passwordHook.setConfirmPassword}
                error={passwordHook.error}
                success={passwordHook.success}
                onSubmit={passwordHook.handleChangePassword}
                onCancel={() => passwordHook.setShowChangePass(false)}
              />
            )}

            {showEditProfile && (
              <EditProfileModal
                admin={{
                  _id: user.id,
                  firstName: user.firstName,
                  lastName: user.lastName ?? "",
                  name:
                    user.firstName + (user.lastName ? ` ${user.lastName}` : ""),
                  email: user.email,
                  phone: user.phone ?? "",
                  role: "user",
                  isVerified: true,
                  isEmailVerified: true,
                  isBanned: false,
                  createdAt: "",
                  updatedAt: "",
                }}
                onClose={() => setShowEditProfile(false)}
                onSave={handleEditProfileSave}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;
