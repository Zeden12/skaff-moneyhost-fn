import React, { useState } from 'react';
import { X, Lock, Mail, RefreshCw } from 'lucide-react';
import { generateOtp, verifyOtp, resendOtp } from '../../api/otp';

interface OTPModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title: string;
  description: string;
  purpose: string;
}

const OTPModal: React.FC<OTPModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  title,
  description,
  purpose
}) => {
  const [step, setStep] = useState<'generate' | 'verify' | 'verified'>('generate');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleGenerateOTP = async () => {
    setLoading(true);
    setError(undefined);
    try {
      await generateOtp(purpose);
      setStep('verify');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError(undefined);
    try {
      const response = await verifyOtp(purpose, otp);
      if (response.data?.success) {
        setStep('verified');
        onSuccess();
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    setError(undefined);
    try {
      await resendOtp(purpose);
      setError('OTP resent successfully!');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  const resetModal = () => {
    setStep('generate');
    setOtp('');
    setError(undefined);
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  return (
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
        maxWidth: '400px',
        width: '90%',
        border: '1px solid #334155',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={20} color="#10b981" />
            <h3 style={{ margin: 0, color: '#fff', fontSize: '18px', fontWeight: '600' }}>
              {title}
            </h3>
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

        {/* Description */}
        <p style={{
          color: '#94a3b8',
          marginBottom: '20px',
          lineHeight: '1.5',
        }}>
          {description}
        </p>

        {/* Error Message */}
        {error && (
          <div style={{
            backgroundColor: error.includes('success') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: error.includes('success') ? '#10b981' : '#ef4444',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px',
          }}>
            {error}
          </div>
        )}

        {/* Generate OTP Step */}
        {step === 'generate' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              backgroundColor: '#0f172a',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #334155',
            }}>
              <Mail size={32} color="#10b981" style={{ marginBottom: '12px' }} />
              <p style={{ color: '#e2e8f0', margin: 0 }}>
                We'll send a 6-digit verification code to your registered email address.
              </p>
            </div>
            <button
              onClick={handleGenerateOTP}
              disabled={loading}
              style={{
                backgroundColor: '#10b981',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                width: '100%',
              }}
            >
              {loading ? 'Generating...' : 'Generate OTP'}
            </button>
          </div>
        )}

        {/* Verify OTP Step */}
        {step === 'verify' && (
          <div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                color: '#e2e8f0',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '500',
              }}>
                Enter OTP Code
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setOtp(value);
                }}
                placeholder="000000"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #334155',
                  backgroundColor: '#0f172a',
                  color: '#fff',
                  fontSize: '18px',
                  textAlign: 'center',
                  letterSpacing: '0.1em',
                  boxSizing: 'border-box',
                }}
                maxLength={6}
                autoFocus
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleVerifyOTP}
                disabled={loading || !otp || otp.length !== 6}
                style={{
                  backgroundColor: '#10b981',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: loading || !otp || otp.length !== 6 ? 'not-allowed' : 'pointer',
                  opacity: loading || !otp || otp.length !== 6 ? 0.7 : 1,
                  flex: 1,
                }}
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button
                onClick={handleResendOTP}
                disabled={loading}
                style={{
                  backgroundColor: '#334155',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                }}
                title="Resend OTP"
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Success Step */}
        {step === 'verified' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              color: '#10b981',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '20px',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#10b981',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
              }}>
                <span style={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>✓</span>
              </div>
              <p style={{ margin: 0, fontWeight: '600' }}>
                OTP verified successfully!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OTPModal;
