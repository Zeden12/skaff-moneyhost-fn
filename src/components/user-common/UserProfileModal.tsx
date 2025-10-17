import React from "react";
import { Wallet, User, Mail, Phone, MapPin, X } from "lucide-react";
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
const formatCurrency = (amount: number) => {
  return `RWF ${amount.toLocaleString("en-RW", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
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
const ProfileHeader = ({ onClose }: { onClose: () => void }) => (
  <div className="flex justify-between items-center p-6 border-b border-slate-700">
    <h2 className="text-xl font-bold text-white">Profile</h2>
    <button
      onClick={onClose}
      className="text-slate-400 hover:text-white text-2xl p-1 rounded hover:bg-slate-700 transition-colors"
    >
      <X size={24} />
    </button>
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

const ProfileInfoSection = ({ user }: { user: User }) => {
  const profileFields = [
    {
      icon: <User size={16} />,
      label: "Name",
      value: `${user.firstName} ${user.lastName}`,
      colorClass: "text-white",
    },
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: user.email,
      colorClass: "text-blue-400",
    },
    ...(user.phone
      ? [
          {
            icon: <Phone size={16} />,
            label: "Phone",
            value: user.phone,
            colorClass: "text-white",
          },
        ]
      : []),
    ...(user.location
      ? [
          {
            icon: <MapPin size={16} />,
            label: "Location",
            value: user.location,
            colorClass: "text-white",
          },
        ]
      : []),
    {
      icon: <Wallet size={16} />,
      label: "Account Balance",
      value: formatCurrency(user.balance),
      colorClass: "text-emerald-400",
    },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {profileFields.map((field, index) => (
        <div key={index}>
          <div className="text-slate-400 text-sm font-medium mb-1 flex items-center gap-2">
            {field.icon}
            {field.label}
          </div>
          <div className={`text-lg font-bold ${field.colorClass}`}>
            {field.value}
          </div>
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
  <div className="flex flex-col gap-4 mt-8 w-full items-center">
    <button
      onClick={onGetShareLink}
      disabled={shareLoading}
      className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-600/50 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer disabled:cursor-not-allowed w-full max-w-64 shadow-md disabled:opacity-70 transition-colors"
    >
      {shareLoading ? "Loading..." : "My Profile Link"}
    </button>
    <button
      onClick={onEditProfile}
      className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer w-full max-w-64 shadow-md transition-colors"
    >
      Edit Profile
    </button>
    {canChangePassword && (
      <button
        onClick={onChangePassword}
        className="bg-purple-600 hover:bg-purple-700 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer w-full max-w-64 shadow-md transition-colors"
      >
        Change Password
      </button>
    )}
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
      <div className="mt-3 text-emerald-400 break-all text-sm">
        <b>Share Link:</b>{" "}
        <a
          href={shareLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 underline"
        >
          {shareLink}
        </a>
      </div>
    )}
    {shareError && (
      <div className="mt-3 text-red-400 text-sm">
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
  <div className="bg-slate-900 rounded-lg p-6 mt-6 border border-slate-700 w-full">
    <h4 className="text-white text-lg font-semibold mb-4">
      Change Password
    </h4>
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-slate-400 text-xs font-medium mb-1.5 block">
          New Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm outline-none focus:border-blue-500"
          required
        />
      </div>
      <div>
        <label className="text-slate-400 text-xs font-medium mb-1.5 block">
          Confirm Password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm outline-none focus:border-blue-500"
          required
        />
      </div>

      {error && <div className="text-red-400 text-xs">{error}</div>}
      {success && (
        <div className="text-emerald-400 text-xs">
          Password changed successfully!
        </div>
      )}
      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-4.5 py-2.5 font-semibold text-sm cursor-pointer flex-1 transition-colors"
        >
          Save Password
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-slate-700 hover:bg-slate-600 text-white border-none rounded-lg px-4.5 py-2.5 font-semibold text-sm cursor-pointer flex-1 transition-colors"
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
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-5"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-2xl max-w-lg w-full min-h-[520px] max-h-[92vh] overflow-hidden border border-slate-700 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <ProfileHeader onClose={onClose} />

        <div className="px-10 pt-10 pb-0 max-h-[calc(92vh-120px)] overflow-y-auto flex flex-col items-center">
          {/* Profile Information */}
          <div className="bg-slate-900 rounded-xl p-9 mb-8 border border-slate-700 w-full max-w-sm flex flex-col items-center shadow-lg">
            <h3 className="text-white text-xl font-bold mb-4 tracking-wide">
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
