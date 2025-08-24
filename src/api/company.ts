
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function createCompany(data: {
  name: string;
  email: string;
  phone?: string;
  shares: number;
  balance: number;
  description?: string;
}) {
  const res = await axios.post(`${API_URL}/company`, data, { withCredentials: true });
  return res.data;
}

export async function fetchCompanies() {
  const res = await axios.get(`${API_URL}/api/company`, { withCredentials: true });
  return res.data;
}
