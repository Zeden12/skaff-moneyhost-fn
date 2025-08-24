import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function fetchCompanyShares(params?: { page?: number; limit?: number }) {
  const res = await axios.get(`${API_URL}/api/company/shares`, { params, withCredentials: true });
  return res.data;
}
