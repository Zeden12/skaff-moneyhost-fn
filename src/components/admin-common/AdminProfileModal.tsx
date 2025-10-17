import React, { useEffect, useState } from "react";
import { Wallet, User, Mail, Phone, FileText, X } from "lucide-react";
import { getCurrentUser } from "../../api/auth";
import EditProfileModal from "./EditProfileModal";
import { Admin } from "../../types/Admin";

type AdminProfileModalProps = {
  admin?: Admin;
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

// Component Functions
const ProfileHeader = ({ onClose }: { onClose: () => void }) => (
  <div className="flex justify-between items-center p-8 border-b border-slate-700">
    <h2 className="text-xl font-bold text-white">Admin Profile</h2>
    <button
      onClick={onClose}
      className="text-slate-400 hover:text-white text-2xl p-2 rounded hover:bg-slate-700 transition-colors"
    >
      <X size={24} />
    </button>
  </div>
);

const ProfileInfoSection = ({ admin }: { admin: Admin }) => {
  const profileFields = [
    {
      icon: <User size={16} />,
      label: "Name",
      value: admin.name || `${admin.firstName} ${admin.lastName}`,
      colorClass: "text-white",
    },
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: admin.email,
      colorClass: "text-blue-400",
    },
    ...(admin.phone
      ? [
          {
            icon: <Phone size={16} />,
            label: "Phone",
            value: admin.phone,
            colorClass: "text-white",
          },
        ]
      : []),
    ...(admin.registrationNumber
      ? [
          {
            icon: <FileText size={16} />,
            label: "Registration Number",
            value: admin.registrationNumber,
            colorClass: "text-white",
          },
        ]
      : []),
    ...(admin.address
      ? [
          {
            icon: <FileText size={16} />,
            label: "Address",
            value: admin.address,
            colorClass: "text-white",
          },
        ]
      : []),
    ...(admin.balance !== undefined
      ? [
          {
            icon: <Wallet size={16} />,
            label: "Account Balance",
            value: formatCurrency(admin.balance),
            colorClass: "text-emerald-400",
          },
        ]
      : []),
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
  onEditProfile,
  canChangePassword,
}: {
  onEditProfile: () => void;
  canChangePassword: boolean;
}) => (
  <div className="flex flex-col gap-4 mt-8 w-full items-center">
    <button
      onClick={onEditProfile}
      className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer w-full max-w-64 shadow-md transition-colors"
    >
      Edit Profile
    </button>
    {canChangePassword && (
      <button
        onClick={() => {}}
        className="bg-purple-600 hover:bg-purple-700 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer w-full max-w-64 shadow-md transition-colors"
      >
        Change Password
      </button>
    )}
  </div>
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
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[5000]">
    <div className="bg-slate-900 rounded-xl p-8 max-w-md w-full mx-4 relative shadow-2xl">
      <button
        onClick={onCancel}
        className="absolute top-4 right-4 text-white text-2xl hover:text-slate-400"
      >
        ×
      </button>
      <h2 className="text-2xl font-bold text-white mb-4">
        Change Password
      </h2>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm outline-none focus:border-blue-500"
          required
        />
        <input
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-3 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm outline-none focus:border-blue-500"
          required
        />
        {error && (
          <div className="text-red-400 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="text-emerald-400 font-semibold text-base">
            Password changed successfully!
          </div>
        )}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-4.5 py-2.5 font-semibold text-sm cursor-pointer w-full transition-colors"
        >
          Save Password
        </button>
      </form>
    </div>
  </div>
);

const AdminProfileModal: React.FC<AdminProfileModalProps> = ({
  onClose,
  canChangePassword = false,
  open = true,
  minimal = false,
}) => {
  console.log("Minimal prop:", minimal);
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showChangePass, setShowChangePass] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  useEffect(() => {
    async function fetchAdmin() {
      setLoading(true);
      setError("");
      try {
        const user = await getCurrentUser();
        // Map User to Admin type, fill missing fields with defaults or empty strings
        const mappedAdmin: Admin = {
          _id: user.id || "",
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          name: user.name || "",
          email: user.email,
          phone: "", // Not present in User, set as empty or fetch elsewhere
          role: user.role || "admin",
          isVerified: false, // Not present in User, set default
          isEmailVerified: false, // Not present in User, set default
          isBanned: false, // Not present in User, set default
          createdAt: "", // Not present in User, set default
          updatedAt: "", // Not present in User, set default
          profileShareId: undefined,
          wallet: undefined,
        };
        setAdmin(mappedAdmin);
      } catch {
        setError("Failed to fetch admin profile.");
      } finally {
        setLoading(false);
      }
    }
    if (open) fetchAdmin();
  }, [open]);

  useEffect(() => {
    if (!open) {
      setShowChangePass(false);
    }
  }, [open]);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setSuccess(false);

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    // TODO: Implement actual password change API call
    setSuccess(true);
    setTimeout(() => {
      setShowChangePass(false);
      setPassword("");
      setConfirmPassword("");
      setSuccess(false);
    }, 2000);
  };

  if (!open) return null;

  return (
    <>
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
            {/* Loading State */}
            {loading && (
              <div className="text-slate-400 text-center py-10">
                Loading...
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="text-red-400 text-center py-10">
                {error}
              </div>
            )}

            {/* Profile Information */}
            {admin && !loading && (
              <div className="bg-slate-900 rounded-xl p-9 mb-8 border border-slate-700 w-full max-w-sm flex flex-col items-center shadow-lg">
                <h3 className="text-white text-xl font-bold mb-4 tracking-wide">
                  Profile Information
                </h3>

                <ProfileInfoSection admin={admin} />

                <ActionButtons
                  onEditProfile={() => setShowEditProfile(true)}
                  canChangePassword={canChangePassword}
                />

                {showEditProfile && (
                  <EditProfileModal
                    admin={admin}
                    onClose={() => setShowEditProfile(false)}
                    onSave={() => {
                      // TODO: Save logic (mock for now)
                      setShowEditProfile(false);
                    }}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {showChangePass && (
        <ChangePasswordForm
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          error={passwordError}
          success={success}
          onSubmit={handleChangePassword}
          onCancel={() => setShowChangePass(false)}
        />
      )}
    </>
  );
};

export default AdminProfileModal;
