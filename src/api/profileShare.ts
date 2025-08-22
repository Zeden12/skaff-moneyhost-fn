import { api } from "./auth";

export async function getProfileShareLink() {
  const res = await api.get("/api/transaction/share-link");
  return res.data;
}
