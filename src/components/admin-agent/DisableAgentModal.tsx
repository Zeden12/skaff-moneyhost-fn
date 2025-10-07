import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type Agent = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: "enabled" | "disabled";
};

type DisableAgentModalProps = {
  agent: Agent;
  onClose: () => void;
};

const DisableAgentModal: React.FC<DisableAgentModalProps> = ({
  agent,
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
    console.log("OTP entered for disable:", otp);
    setShowOtpModal(false);
    setSubmitted(true);
    setTimeout(onClose, 1000);
  };

  return (
    <>
      <div className="fixed inset-0 bg-opacity-50 z-50 flex items-center justify-center p-4 bg-transparent">
        <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md shadow-xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl leading-none"
          >
            &times;
          </button>

          {/* Header */}
          <h2 className="text-lg font-semibold text-white mb-4">
            Disable Agent
          </h2>

          {submitted ? (
            <div className="text-red-500 font-semibold text-center my-6">
              Agent disabled! (mock)
            </div>
          ) : (
            <form onSubmit={handleDisable}>
              <div className="mb-4 text-gray-300">
                Are you sure you want to <span className="font-bold">disable</span>{" "}
                <span className="font-bold">{agent.name}</span> ({agent.email})?
              </div>
              
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-gray-600 text-white rounded-md text-sm font-medium hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Disable
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {showOtpModal && (
        <OtpModal
          onConfirm={handleOtpConfirm}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </>
  );
};

export default DisableAgentModal;