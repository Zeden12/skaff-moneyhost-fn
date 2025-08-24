import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function fetchInvestors(params?: { page?: number; limit?: number }) {
  const res = await axios.get(`${API_URL}/api/user/investors`, { params, withCredentials: true });
  return res.data;
}
