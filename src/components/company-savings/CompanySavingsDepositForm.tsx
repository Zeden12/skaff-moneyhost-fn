import React, { useState } from "react";
import { TrendingUp, DollarSign } from "lucide-react";
import { depositToSavings } from "../../api/company/savings";
import { showSuccessToast, showErrorToast } from "../../utils/errorHandler";
import OTPModal from "../common/OTPModal";

interface CompanySavingsDepositFormProps {
  onSuccess?: () => void;
}

const CompanySavingsDepositForm: React.FC<CompanySavingsDepositFormProps> = ({ onSuccess }) => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<{ amount: number; description?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prevent multiple submissions
    if (isLoading) return;
    
    // Validate form
    const depositAmount = parseFloat(amount);
    if (!depositAmount || depositAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    
    // Store form data and show OTP modal
    setPendingFormData({
      amount: depositAmount,
      description: description.trim() || undefined,
    });
    setShowOTPModal(true);
    setError(null);
  };

  const handleOTPSuccess = async () => {
    if (!pendingFormData) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      await depositToSavings(pendingFormData);
      
      // Reset form on success
      setAmount("");
      setDescription("");
      setPendingFormData(null);
      setShowOTPModal(false);
      
      // Call success callback to refresh parent data
      if (onSuccess) {
        onSuccess();
      }
      
      // Show success notification
      const formattedAmount = new Intl.NumberFormat("en-RW", {
        style: "currency",
        currency: "RWF",
        minimumFractionDigits: 0,
      }).format(pendingFormData.amount);
      
      showSuccessToast(`Successfully deposited ${formattedAmount} to savings!`);
    } catch (error) {
      console.error("Failed to deposit to savings:", error);
      showErrorToast(error as any);
      setError(error instanceof Error ? error.message : "Failed to deposit to savings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPClose = () => {
    setShowOTPModal(false);
    setPendingFormData(null);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp size={20} className="text-green-400" />
        <h3 className="text-white text-lg font-semibold">
          Deposit to Savings
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Amount
          </label>
          <div className="relative">
            <DollarSign size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount to deposit"
              className="
                w-full pl-10 pr-4 py-3 rounded-lg border border-slate-600 
                bg-slate-700 text-white placeholder-slate-400 
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                transition-all duration-200
              "
              required
              min="1"
              step="0.01"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Description (Optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Purpose of this deposit (e.g., Monthly savings allocation)"
            rows={3}
            className="
              w-full px-4 py-3 rounded-lg border border-slate-600 
              bg-slate-700 text-white placeholder-slate-400 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              transition-all duration-200 resize-vertical
            "
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-blue-800 text-sm">
            <strong>Note:</strong> Funds will be transferred from your main wallet to your savings account immediately.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading || !amount}
          className="
            w-full py-3 px-4 rounded-lg font-medium text-white
            bg-green-600 hover:bg-green-700 
            disabled:bg-slate-600 disabled:cursor-not-allowed
            transition-all duration-200 transform hover:scale-[1.02] disabled:hover:scale-100
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-800
          "
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <TrendingUp size={18} />
              Continue to Verification
            </div>
          )}
        </button>
      </form>

      {/* OTP Modal */}
      <OTPModal
        isOpen={showOTPModal}
        onClose={handleOTPClose}
        onSuccess={handleOTPSuccess}
        title="Verify Savings Deposit"
        description={`Please verify your identity to deposit ${pendingFormData ? new Intl.NumberFormat("en-RW", {
          style: "currency",
          currency: "RWF",
          minimumFractionDigits: 0,
        }).format(pendingFormData.amount) : ''} to your savings account.`}
        purpose="company-savings"
      />
    </div>
  );
};

export default CompanySavingsDepositForm;