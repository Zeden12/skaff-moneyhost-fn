import React, { useState } from "react";
import { updateCompany } from "../../api/company";
import type { AdminCompany } from "../../types/AdminCompany";

type EditCompanyModalProps = {
  company: AdminCompany;
  onUpdate: () => void;
  onClose: () => void;
};

const EditCompanyModal: React.FC<EditCompanyModalProps> = ({
  company,
  onUpdate,
  onClose,
}) => {
  const [name, setName] = useState(company.name || "");
  const [email, setEmail] = useState(company.email || "");
  const [type, setType] = useState(company.type || "");
  const [location, setLocation] = useState(company.location || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !type || !location) {
      alert("All fields are required");
      return;
    }

    setIsSubmitting(true);
    try {
      await updateCompany(company.id, {
        name,
        email,
        type,
        location,
      });
      onUpdate();
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update company");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-md">
      <div className="relative bg-slate-800 rounded-lg px-6 py-6 w-full max-w-md text-white shadow-xl border border-slate-600">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 text-xl hover:text-white focus:outline-none"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold mb-4 text-white">Edit Company</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Company Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3 py-2 rounded border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter company name"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 rounded border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter email address"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Company Type *
            </label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
              className="w-full px-3 py-2 rounded border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Technology, Finance"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-1">
              Location *
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="w-full px-3 py-2 rounded border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter company location"
            />
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-500 focus:outline-none"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 focus:outline-none disabled:opacity-50"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update Company"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCompanyModal;