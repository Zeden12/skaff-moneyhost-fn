import React, { useState } from 'react';
import { X, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import OTPModal from '../common/OTPModal';
import { purchaseShares } from '../../api/user-investments';

interface InvestmentPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  opportunity: {
    id: string;
    companyName: string;
    companyId: string;
    roundTitle: string;
    sharePrice: number;
    availableShares: number;
  };
  selectedPlan: {
    duration: number;
    interestRate: number;
    minInvestment: number;
    maxInvestment: number;
  };
}

const InvestmentPurchaseModal: React.FC<InvestmentPurchaseModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  opportunity,
  selectedPlan
}) => {
  const [amount, setAmount] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleAmountChange = (value: string) => {
    // Remove any non-numeric characters except decimal point
    const numericValue = value.replace(/[^0-9.]/g, '');
    
    // Ensure only one decimal point
    const parts = numericValue.split('.');
    if (parts.length > 2) {
      return;
    }
    
    // Limit decimal places to 2
    if (parts[1] && parts[1].length > 2) {
      return;
    }
    
    setAmount(numericValue);
    const investmentAmount = parseFloat(numericValue) || 0;
    const sharesCount = Math.floor(investmentAmount / opportunity.sharePrice);
    if (sharesCount > opportunity.availableShares) {
      setError(
        `Cannot purchase ${sharesCount.toLocaleString()} shares; only ${opportunity.availableShares.toLocaleString()} available.`
      );
    } else {
      setError(undefined);
    }
  };

  const getSharesCount = () => {
    const investmentAmount = parseFloat(amount) || 0;
    return Math.floor(investmentAmount / opportunity.sharePrice);
  };

  const getEstimatedReturns = () => {
    const investmentAmount = parseFloat(amount) || 0;
    const interest = (investmentAmount * selectedPlan.interestRate) / 100;
    return investmentAmount + interest;
  };

  const isValidAmount = () => {
    const investmentAmount = parseFloat(amount) || 0;
    const sharesCount = getSharesCount();
    return (
      investmentAmount >= selectedPlan.minInvestment &&
      investmentAmount <= selectedPlan.maxInvestment &&
      investmentAmount > 0 &&
      sharesCount <= opportunity.availableShares
    );
  };

  const handleProceedToOTP = () => {
    if (!isValidAmount()) {
      const sharesCount = getSharesCount();
      if (sharesCount > opportunity.availableShares) {
        setError(`Cannot purchase ${sharesCount.toLocaleString()} shares; only ${opportunity.availableShares.toLocaleString()} available.`);
      } else {
        setError(
          `Investment amount must be between $${selectedPlan.minInvestment.toLocaleString()} and $${selectedPlan.maxInvestment.toLocaleString()}`
        );
      }
      return;
    }
    setError(undefined);
    setShowOTPModal(true);
  };

  const handleOTPSuccess = async () => {
    setShowOTPModal(false);
    setLoading(true);
    setError(undefined);

    try {
      await purchaseShares({
        companyId: opportunity.companyId,
        investmentDuration: selectedPlan.duration,
        investmentAmount: parseFloat(amount)
      });

      onSuccess?.();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Investment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetModal = () => {
    setAmount('');
    setError(undefined);
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}>
        <div style={{
          backgroundColor: '#1e293b',
          borderRadius: '12px',
          padding: '24px',
          maxWidth: '500px',
          width: '90%',
          border: '1px solid #334155',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
          }}>
            <div>
              <h3 style={{ margin: 0, color: '#fff', fontSize: '20px', fontWeight: '600' }}>
                Invest in {opportunity.companyName}
              </h3>
              <p style={{ margin: '4px 0 0 0', color: '#94a3b8', fontSize: '14px' }}>
                {opportunity.roundTitle}
              </p>
            </div>
            <button
              onClick={handleClose}
              style={{
                background: 'none',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '4px',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
            >
              <X size={20} />
            </button>
          </div>

          {/* Investment Plan Summary */}
          <div style={{
            backgroundColor: '#0f172a',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '20px',
            border: '1px solid #334155',
          }}>
            <h4 style={{ margin: '0 0 12px 0', color: '#e2e8f0', fontSize: '16px', fontWeight: '600' }}>
              Selected Plan
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={16} color="#10b981" />
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                  {selectedPlan.duration} months
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={16} color="#10b981" />
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                  {selectedPlan.interestRate}% interest
                </span>
              </div>
            </div>
            <div style={{ marginTop: '12px', fontSize: '12px', color: '#64748b' }}>
              Min: ${selectedPlan.minInvestment.toLocaleString()} • Max: ${selectedPlan.maxInvestment.toLocaleString()}
            </div>
          </div>

          {/* Investment Amount Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              color: '#e2e8f0',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '500',
            }}>
              Investment Amount
            </label>
            <div style={{ position: 'relative' }}>
              <DollarSign 
                size={20} 
                color="#94a3b8" 
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 1,
                }}
              />
              <input
                type="text"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                placeholder="0.00"
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 44px',
                  borderRadius: '8px',
                  border: `1px solid ${error ? '#ef4444' : '#334155'}`,
                  backgroundColor: '#0f172a',
                  color: '#fff',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                }}
              />
            </div>
          </div>

          {/* Calculation Summary */}
          {amount && isValidAmount() && (
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}>
              <h4 style={{ margin: '0 0 12px 0', color: '#10b981', fontSize: '14px', fontWeight: '600' }}>
                Investment Summary
              </h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>Shares you'll own:</span>
                <span style={{ color: '#e2e8f0', fontSize: '14px', fontWeight: '500' }}>
                  {getSharesCount().toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>Expected return:</span>
                <span style={{ color: '#10b981', fontSize: '14px', fontWeight: '600' }}>
                  ${getEstimatedReturns().toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>Profit:</span>
                <span style={{ color: '#10b981', fontSize: '14px', fontWeight: '600' }}>
                  ${(getEstimatedReturns() - parseFloat(amount)).toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div style={{
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: '#ef4444',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '16px',
              fontSize: '14px',
            }}>
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleClose}
              style={{
                backgroundColor: '#334155',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                flex: 1,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleProceedToOTP}
              disabled={!isValidAmount() || loading}
              style={{
                backgroundColor: '#10b981',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: !isValidAmount() || loading ? 'not-allowed' : 'pointer',
                opacity: !isValidAmount() || loading ? 0.7 : 1,
                flex: 1,
              }}
            >
              {loading ? 'Processing...' : 'Proceed to Verify'}
            </button>
          </div>
        </div>
      </div>

      {/* OTP Modal */}
      <OTPModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        onSuccess={handleOTPSuccess}
        title="Verify Investment"
        description={`Please verify your investment of $${amount} in ${opportunity.companyName} by entering the OTP sent to your email.`}
        purpose="investment"
      />
    </>
  );
};

export default InvestmentPurchaseModal;
