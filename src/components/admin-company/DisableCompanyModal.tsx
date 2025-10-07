import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type Company = {
  id: string;
  name: string;
  email: string;
  status: "enabled" | "disabled";
  shares: number;
  balance: number;
};

type DisableCompanyModalProps = {
  company: Company;
  onClose: () => void;
};

const DisableCompanyModal: React.FC<DisableCompanyModalProps> = ({
  company,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleDisable = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    // Here you would validate OTP and process disable
    console.log("OTP entered:", otp); // Use otp to resolve warning
    setShowOtpModal(false);
    setSubmitted(true);
    setTimeout(onClose, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-opacity-40 bg-transparent">
      <div className="relative bg-slate-800 rounded-lg px-2 py-3 w-full max-w-xs text-white shadow-xl text-xs">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-lg hover:text-red-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-base font-bold mb-2">Disable Company</h2>
        {submitted ? (
          <div className="text-red-500 font-bold text-sm text-center my-6">
            Company disabled! (mock)
          </div>
        ) : (
          <form onSubmit={handleDisable}>
            <div className="mb-3">
              Are you sure you want to <b>disable</b> <b>{company.name}</b> (
              {company.email})?
            </div>
            <div className="flex gap-2 justify-end mt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-2 py-1 bg-slate-700 text-white rounded font-medium text-xs hover:bg-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-2 py-1 bg-red-600 text-white rounded font-medium text-xs hover:bg-red-500"
              >
                Disable
              </button>
            </div>
          </form>
        )}
      </div>
      {/* OTP Modal */}
      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </div>
  );
};

export default DisableCompanyModal;
