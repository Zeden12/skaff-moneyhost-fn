import { api, ApiResponse } from "./auth";
import { TransactionHistoryResponse } from "../types/transaction";

export async function getTransactionHistory(page = 1, limit = 10): Promise<ApiResponse<TransactionHistoryResponse>> {
  const res = await api.get<ApiResponse<TransactionHistoryResponse>>(`/api/transaction/history?page=${page}&limit=${limit}`);
  return res.data;
}
