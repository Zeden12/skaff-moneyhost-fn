
import { api } from "./auth";

export async function createCompany(data: {
  name: string;
  email: string;
  type: string;
  location: string;
}) {
  const res = await api.post(`/api/company`, data);
  return res.data;
}

export async function fetchCompanies() {
  const res = await api.get(`/api/company`);
  return res.data;
}
