import { api } from "./auth";

export async function getUserWallet() {
  const res = await api.get("/api/user/wallet");
  return res.data.data;
}
