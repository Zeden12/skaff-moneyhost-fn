import { api, ApiResponse } from "./auth";
import { TransactionStats, TransferFundsRequest, TransactionHistoryResponse } from "../types/transaction";

export async function transferFunds(payload: TransferFundsRequest) {
  const res = await api.post<ApiResponse<any>>("/api/transaction/transfer", payload);
  return res.data;
}

export async function getTransactionStats(): Promise<ApiResponse<TransactionStats>> {
  const res = await api.get<ApiResponse<TransactionStats>>("/api/transaction/stats");
  return res.data;
}

export async function getTransactionHistory(page: number = 1, limit: number = 10): Promise<ApiResponse<TransactionHistoryResponse>> {
  const res = await api.get<ApiResponse<TransactionHistoryResponse>>(`/api/transaction/history?page=${page}&limit=${limit}`);
  return res.data;
}

export async function generateOtp(payload?: { purpose: string }) {
  const res = await api.post("/api/otp/generate", payload || {});
  return res.data;
}

export async function verifyOtp(payload: { otp: string; purpose: string }) {
  const res = await api.post("/api/otp/verify", payload);
  return res.data;
}

export async function resendOtp(payload?: { purpose: string }) {
  const res = await api.post("/api/otp/resend", payload || {});
  return res.data;
}
