import { api } from "./auth";

export async function getUserProfileByShareId(shareId: string) {
  const res = await api.get(`/api/transaction/profile/${shareId}`);
  return res.data;
}
