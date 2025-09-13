import { api } from "./auth";

export async function fetchInvestmentOpportunities(params?: { page?: number; limit?: number }) {
  const res = await api.get(`/api/investments/opportunities`, { params });
  return res.data;
}
