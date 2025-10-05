import React, { useState } from "react";
import OtpModal from "../admin-common/OtpModal";

type CreateShareModalProps = {
  onCreate: (share: any) => void;
  onClose: () => void;
  companies: Array<{ id: string; name: string; shares: number }>;
};

const CreateShareModal: React.FC<CreateShareModalProps> = ({
  onCreate,
  onClose,
  companies = [],
}) => {
  const [companyId, setCompanyId] = useState("");
  const [sharesToAdd, setSharesToAdd] = useState(0);
  const [description, setDescription] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [shareData, setShareData] = useState<any>(null);
  const [plans, setPlans] = useState([{ duration: '', rate: '' }]);
  
  const selectedCompany = companies.find((c) => c.id === companyId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyId) return;
    if (!plans.length || plans.some(p => !p.duration || !p.rate)) return;

    const newShare = {
      id: Date.now().toString(),
      companyId,
      sharesToAdd,
      description,
      plans,
    };

    setShareData(newShare);
    setShowOtpModal(true);
  };

  const handleOtpConfirm = (otp: string) => {
    console.log("Share creation confirmed with OTP:", otp);
    console.log("Share data:", shareData);
    onCreate(shareData);
    setShowOtpModal(false);
    setShareData(null);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-opacity-50 z-50 flex items-center justify-center p-4 bg-transparent">
        <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">Add Share</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-2xl leading-none"
            >
              &times;
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Company Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Company Name
              </label>
              <select
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
                required
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="" disabled>Select a company</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {selectedCompany && (
                <div className="text-gray-400 text-xs mt-1">
                  Current Shares: <span className="font-medium">{selectedCompany.shares}</span>
                </div>
              )}
            </div>

            {/* Shares Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Number of Shares to Add or Remove
              </label>
              <input
                type="number"
                placeholder="e.g. 100 or -50"
                value={sharesToAdd}
                onChange={(e) => setSharesToAdd(Number(e.target.value))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="text-gray-400 text-xs mt-1">
                Enter a positive number to add shares, or a negative number to remove shares.
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Description
              </label>
              <textarea
                placeholder="Optional: Add details about this share change."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical"
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-white mb-2">Investment Plans</div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {plans.map((plan, idx) => (
                  <div key={idx} className="flex gap-2 items-start p-2 bg-gray-700 rounded-md">
                    <select
                      value={plan.duration}
                      onChange={e => {
                        const newPlans = [...plans];
                        newPlans[idx].duration = e.target.value;
                        setPlans(newPlans);
                      }}
                      required
                      className="flex-1 px-2 py-1 bg-gray-600 border border-gray-500 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">Select</option>
                      <option value="3m">3 Months</option>
                      <option value="6m">6 Months</option>
                      <option value="1y">1 Year</option>
                      <option value="2y">2 Years</option>
                    </select>
                    <input
                      type="number"
                      min={0}
                      step={0.01}
                      value={plan.rate}
                      onChange={e => {
                        const newPlans = [...plans];
                        newPlans[idx].rate = e.target.value;
                        setPlans(newPlans);
                      }}
                      placeholder="Rate %"
                      className="w-20 px-2 py-1 bg-gray-600 border border-gray-500 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setPlans(plans.filter((_, i) => i !== idx))}
                      disabled={plans.length === 1}
                      className="px-2 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPlans([...plans, { duration: '', rate: '' }])}
                className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700"
              >
                + Add Plan
              </button>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-600 text-white rounded-md text-sm font-medium hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Add Share
              </button>
            </div>
          </form>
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

export default CreateShareModal;