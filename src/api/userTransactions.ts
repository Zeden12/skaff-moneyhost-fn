import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getUserTransactions() {
  const res = await axios.get(`${API_URL}/api/wallet/my-transactions`, { withCredentials: true });
  return res.data.data.transactions;
}
