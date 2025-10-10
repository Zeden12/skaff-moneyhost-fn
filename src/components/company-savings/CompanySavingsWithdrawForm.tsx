import React, { useState } from "react";
import { TrendingDown, DollarSign } from "lucide-react";
import { requestSavingsWithdrawal } from "../../api/company/savings";
import { showSuccessToast, showErrorToast } from "../../utils/errorHandler";
import OTPModal from "../common/OTPModal";

interface CompanySavingsWithdrawFormProps {
  onSuccess?: () => void;
}

const CompanySavingsWithdrawForm: React.FC<CompanySavingsWithdrawFormProps> = ({ onSuccess }) => {
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<{ amount: number; description: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prevent multiple submissions
    if (isLoading) return;
    
    // Validate form
    const withdrawalAmount = parseFloat(amount);
    if (!withdrawalAmount || withdrawalAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    
    if (!reason.trim()) {
      setError("Please provide a reason for withdrawal");
      return;
    }
    
    // Store form data and show OTP modal
    setPendingFormData({
      amount: withdrawalAmount,
      description: reason.trim(),
    });
    setShowOTPModal(true);
    setError(null);
  };

  const handleOTPSuccess = async () => {
    if (!pendingFormData) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      await requestSavingsWithdrawal(pendingFormData);
      
      // Reset form on success
      setAmount("");
      setReason("");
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
      
      showSuccessToast(`Withdrawal request for ${formattedAmount} submitted successfully! Awaiting admin approval.`);
    } catch (error) {
      console.error("Failed to request withdrawal:", error);
      showErrorToast(error as any);
      setError(error instanceof Error ? error.message : "Failed to submit withdrawal request");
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
        <TrendingDown size={20} className="text-red-400" />
        <h3 className="text-white text-lg font-semibold">
          Request Withdrawal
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
              placeholder="Enter amount to withdraw"
              className="
                w-full pl-10 pr-4 py-3 rounded-lg border border-slate-600 
                bg-slate-700 text-white placeholder-slate-400 
                focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent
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
            Reason for Withdrawal
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Please provide a detailed reason for this withdrawal request"
            rows={4}
            className="
              w-full px-4 py-3 rounded-lg border border-slate-600 
              bg-slate-700 text-white placeholder-slate-400 
              focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent
              transition-all duration-200 resize-vertical
            "
            required
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {/* <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="text-amber-800">
              <p className="font-medium text-sm mb-1">Withdrawal Request Notice</p>
              <ul className="text-xs space-y-1">
                <li>• All withdrawal requests require admin approval</li>
                <li>• Processing time: 1-3 business days</li>
                <li>• You will be notified once your request is reviewed</li>
                <li>• Provide a clear reason to expedite approval</li>
              </ul>
            </div>
          </div>
        </div> */}

        <button
          type="submit"
          disabled={isLoading || !amount || !reason}
          className="
            w-full py-3 px-4 rounded-lg font-medium text-white
            bg-red-600 hover:bg-red-700 
            disabled:bg-slate-600 disabled:cursor-not-allowed
            transition-all duration-200 transform hover:scale-[1.02] disabled:hover:scale-100
            focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800
          "
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Submitting Request...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <TrendingDown size={18} />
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
        title="Verify Withdrawal Request"
        description={`Please verify your identity to request withdrawal of ${pendingFormData ? new Intl.NumberFormat("en-RW", {
          style: "currency",
          currency: "RWF",
          minimumFractionDigits: 0,
        }).format(pendingFormData.amount) : ''} from your savings account.`}
        purpose="company-savings"
      />
    </div>
  );
};

export default CompanySavingsWithdrawForm;