import { api } from "./auth";

export async function getUserTransactions() {
  const res = await api.get(`/api/wallet/my-transactions`);
  return res.data.data.transactions;
}
