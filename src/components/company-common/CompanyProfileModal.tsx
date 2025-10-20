import React from "react";
import { Wallet, Building, Mail, Phone, MapPin, FileText, X } from "lucide-react";
import EditProfileModal from "../admin-common/EditProfileModal";

type Company = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  registrationNumber?: string;
  address?: string;
  balance?: number;
  status?: "enabled" | "disabled";
};

type CompanyProfileModalProps = {
  company: Company;
  onClose: () => void;
  open?: boolean;
};

// Utility Functions
const formatCurrency = (amount: number | undefined) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return "RWF 0";
  }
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
  <div className="flex justify-between items-center p-8 border-b border-slate-700">
    <div>
      <h2 className="text-2xl font-extrabold text-white mb-1 tracking-wide">
        Company Profile
      </h2>
      <p className="text-slate-400 text-sm font-medium">
        Manage your company account settings
      </p>
    </div>
    <button
      onClick={onClose}
      className="text-slate-400 hover:text-white text-2xl p-2 rounded hover:bg-slate-700 transition-colors"
    >
      <X size={24} />
    </button>
  </div>
);

const ProfileInfoSection = ({ company }: { company: Company }) => {
  const profileFields = [
    {
      icon: <Building size={16} />,
      label: "Company Name",
      value: company.name,
      colorClass: "text-white",
    },
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: company.email,
      colorClass: "text-blue-400",
    },
    ...(company.phone
      ? [
          {
            icon: <Phone size={16} />,
            label: "Phone",
            value: company.phone,
            colorClass: "text-white",
          },
        ]
      : []),
    ...(company.registrationNumber
      ? [
          {
            icon: <FileText size={16} />,
            label: "Registration Number",
            value: company.registrationNumber,
            colorClass: "text-white",
          },
        ]
      : []),
    ...(company.address
      ? [
          {
            icon: <MapPin size={16} />,
            label: "Address",
            value: company.address,
            colorClass: "text-white",
          },
        ]
      : []),
    {
      icon: <Wallet size={16} />,
      label: "Account Balance",
      value: formatCurrency(company.balance),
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
  onEditProfile,
  onChangePassword,
}: {
  onEditProfile: () => void;
  onChangePassword: () => void;
}) => (
  <div className="flex flex-col gap-4 mt-8 w-full items-center">
    <button
      onClick={onEditProfile}
      className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer w-full max-w-64 shadow-md transition-colors"
    >
      Edit Profile
    </button>
    <button
      onClick={onChangePassword}
      className="bg-purple-600 hover:bg-purple-700 text-white border-none rounded-lg px-8 py-3.5 font-bold text-lg cursor-pointer w-full max-w-64 shadow-md transition-colors"
    >
      Change Password
    </button>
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

// Main Component
const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  company,
  onClose,
  open = true,
}) => {
  const [showEditProfile, setShowEditProfile] = React.useState(false);
  const passwordHook = usePasswordChange();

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
            {/* Profile Information */}
            <div className="bg-slate-900 rounded-xl p-9 mb-8 border border-slate-700 w-full max-w-sm flex flex-col items-center shadow-lg">
              <h3 className="text-white text-xl font-bold mb-4 tracking-wide">
                Profile Information
              </h3>

              <ProfileInfoSection company={company} />

              <ActionButtons
                onEditProfile={() => setShowEditProfile(true)}
                onChangePassword={() => passwordHook.setShowChangePass(true)}
              />

              {showEditProfile && (
                <EditProfileModal
                  agent={{
                    name: company.name,
                    email: company.email,
                    phone: company.phone,
                    location: company.address,
                  }}
                  onClose={() => setShowEditProfile(false)}
                  onSave={handleEditProfileSave}
                />
              )}
            </div>
          </div>
        </div>
      </div>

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
    </>
  );
};

export default CompanyProfileModal;