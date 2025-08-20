import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getUserWallet() {
  const res = await axios.get(`${API_URL}/api/user/wallet`, { withCredentials: true });
  return res.data.data;
}
