import { api } from "./auth";

export async function transferFunds(payload: {
  receiverProfileShareId: string;
  amount: number;
  description?: string;
}) {
  const res = await api.post("/api/transaction/transfer", payload);
  return res.data;
}

export async function generateOtp() {
  const res = await api.post("/api/otp/generate", {});
  return res.data;
}

export async function verifyOtp(payload: { otp: string; purpose: string }) {
  const res = await api.post("/api/otp/verify", payload);
  return res.data;
}

export async function resendOtp() {
  const res = await api.post("/api/otp/resend", {});
  return res.data;
}
