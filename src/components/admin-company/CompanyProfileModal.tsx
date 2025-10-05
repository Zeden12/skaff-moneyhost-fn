import React from "react";

type Company = {
  id: string;
  name: string;
  email: string;
  status: "enabled" | "disabled";
  shares: number;
  balance: number;
  address?: string;
  registrationNumber?: string;
  phone?: string;
  description?: string;
  availableShares?: number;
  depositedMoney?: number;
  moneyEarnedFromShares?: number;
};

type CompanyProfileModalProps = {
  company: Company;
  onClose: () => void;
};

const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  company,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 bg-transparent">
      <div className="relative bg-slate-800 rounded-xl px-6 py-8 w-full max-w-md text-white shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl hover:text-blue-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4">Company Profile</h2>
        <div className="mb-3">
          <span className="font-semibold">Name:</span> {company.name}
        </div>
        <div className="mb-3">
          <span className="font-semibold">Email:</span> {company.email}
        </div>
        <div className="mb-3">
          <span className="font-semibold">Total Shares:</span>{" "}
          {company.shares?.toLocaleString()}
        </div>
        <div className="mb-3">
          <span className="font-semibold">Available Shares:</span>{" "}
          {company.availableShares?.toLocaleString()}
        </div>
        <div className="mb-3">
          <span className="font-semibold">Deposited Money:</span> $
          {company.depositedMoney?.toLocaleString()}
        </div>
        <div className="mb-3">
          <span className="font-semibold">Money Earned from Shares:</span> $
          {company.moneyEarnedFromShares?.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default CompanyProfileModal;
