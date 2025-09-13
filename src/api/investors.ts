import { api } from "./auth";

export async function fetchInvestors(params?: { page?: number; limit?: number }) {
  const res = await api.get(`/api/user/investors`, { params });
  return res.data;
}
