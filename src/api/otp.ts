import axios from 'axios';
import { api } from './auth';

export const generateOtp = async (purpose: string) => {
  // Use authenticated API instance so OTP is sent to logged-in user's email
  return api.post('/api/otp/generate', { purpose });
};

export const verifyOtp = async (otp: string, purpose: string) => {
  return axios.post('/api/otp/verify', { otp, purpose });
};

export const resendOtp = async (purpose: string) => {
  return axios.post('/api/otp/resend', { purpose });
};
