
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

export async function updateCompany(id: string, data: {
  name?: string;
  type?: string;
  location?: string;
  email?: string;
}) {
  const res = await api.put(`/api/company/${id}`, data);
  return res.data;
}

export async function deleteCompany(id: string) {
  const res = await api.delete(`/api/company/${id}`);
  return res.data;
}
