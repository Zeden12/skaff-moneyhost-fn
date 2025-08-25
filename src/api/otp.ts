import { api } from './auth';

export const generateOtp = async (purpose: string) => {
  return api.post('/api/otp/generate', { purpose });
};

/**
 * Verify OTP for a given purpose (e.g., 'withdrawal').
 */
export const verifyOtp = async (purpose: string, otp: string) => {
  return api.post('/api/otp/verify', { purpose, otp });
};

export const resendOtp = async (purpose: string) => {
  return api.post('/api/otp/resend', { purpose });
};
