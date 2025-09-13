
import { api } from "./auth";

export async function createCompany(data: {
  name: string;
  email: string;
  phone?: string;
  shares: number;
  balance: number;
  description?: string;
}) {
  const res = await api.post(`/company`, data);
  return res.data;
}

export async function fetchCompanies() {
  const res = await api.get(`/api/company`);
  return res.data;
}
