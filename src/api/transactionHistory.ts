import { api } from "./auth";

export async function getTransactionHistory(page = 1, limit = 10) {
  const res = await api.get(`/api/transaction/history?page=${page}&limit=${limit}`);
  return res.data;
}
