import { api } from "./auth";

export async function fetchCompanyShares(params?: { page?: number; limit?: number }) {
  const res = await api.get(`/api/company/shares`, { params });
  return res.data;
}
