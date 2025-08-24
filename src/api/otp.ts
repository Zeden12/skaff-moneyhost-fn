import axios from 'axios';
import { api } from './auth';

export const generateOtp = async (purpose: string) => {
  return api.post('/api/otp/generate', { purpose });
};

export const verifyOtp = async (otp: string, purpose: string) => {
  return api.post('/api/otp/verify', { otp, purpose });
};

export const resendOtp = async (purpose: string) => {
  return axios.post('/api/otp/resend', { purpose });
};
