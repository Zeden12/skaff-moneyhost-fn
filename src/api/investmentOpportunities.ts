import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function fetchInvestmentOpportunities(params?: { page?: number; limit?: number }) {
  const res = await axios.get(`${API_URL}/api/investments/opportunities`, { params, withCredentials: true });
  return res.data;
}
