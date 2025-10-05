import React, { useState } from "react";
import { createCompany } from "../../api/company";
import { AdminCompany } from "../../types/AdminCompany";

type CreateCompanyModalProps = {
  onCreate: (company: AdminCompany) => void;
  onClose: () => void;
};

const CreateCompanyModal: React.FC<CreateCompanyModalProps> = ({
  onCreate,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shares, setShares] = useState(0);
  const [balance, setBalance] = useState(0);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    // Call backend API to create company
    createCompany({
      name,
      email,
      phone,
      shares,
      balance,
      description,
    })
      .then((company) => {
        onCreate(company); // Pass created company to parent
      })
      .catch((err) => {
        alert("Failed to create company");
        console.error(err);
      });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-opacity-40 bg-transparent">
      <div className="relative bg-slate-800 rounded-lg px-2 py-3 w-full max-w-xs text-white shadow-xl text-xs">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-lg hover:text-blue-400 focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-base font-bold mb-2">Create Company</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-2">
            <div>
              <label className="block text-slate-400 text-xs mb-1">
                Company Name
              </label>
              <input
                type="text"
                placeholder="e.g. Acme Corp"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-1"
              />
              <div className="text-slate-500 text-[10px] mb-1">
                Unique and required.
              </div>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Email</label>
              <input
                type="email"
                placeholder="e.g. contact@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-1"
              />
              <div className="text-slate-500 text-[10px] mb-1">
                Used for communication and login if needed.
              </div>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">
                Phone Number (optional)
              </label>
              <input
                type="text"
                placeholder="e.g. +1234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-1"
              />
              <div className="text-slate-500 text-[10px] mb-1">
                Optional, for reference.
              </div>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">
                Initial Deposit / Held Money
              </label>
              <input
                type="number"
                placeholder="e.g. 10000"
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
                min={0}
                className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-1"
              />
              <div className="text-slate-500 text-[10px] mb-1">
                The company's starting capital.
              </div>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">
                Company Description
              </label>
              <textarea
                placeholder="Brief info about the company"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-white text-xs mb-1 min-h-[40px] resize-y"
              />
              <div className="text-slate-500 text-[10px] mb-1">
                Brief info about the company.
              </div>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">
                Initial Number of Shares
              </label>
              <input
                type="number"
                placeholder="e.g. 1000"
                value={shares}
                onChange={(e) => setShares(Number(e.target.value))}
                min={0}
                className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-white text-xs"
              />
              <div className="text-slate-500 text-[10px] mb-1">
                Used to pre-allocate shares (can be 0).
              </div>
            </div>
          </div>
          <div className="flex gap-2 justify-end mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-2 py-1 bg-slate-700 text-white rounded font-medium text-xs hover:bg-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-2 py-1 bg-blue-600 text-white rounded font-medium text-xs hover:bg-blue-500"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCompanyModal;
