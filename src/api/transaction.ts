import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function transferFunds(payload: {
  recipientId: string;
  amount: number;
  note?: string;
}) {
  const res = await axios.post(`${API_URL}/api/transaction/transfer`, payload, { withCredentials: true });
  return res.data;
}

export async function generateOtp() {
  const res = await axios.post(`${API_URL}/api/otp/generate`, {}, { withCredentials: true });
  return res.data;
}

export async function verifyOtp(payload: { otp: string; purpose: string }) {
  const res = await axios.post(`${API_URL}/api/otp/verify`, payload, { withCredentials: true });
  return res.data;
}

export async function resendOtp() {
  const res = await axios.post(`${API_URL}/api/otp/resend`, {}, { withCredentials: true });
  return res.data;
}
