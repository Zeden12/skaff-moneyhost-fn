
import { api } from "./auth";

export async function getAllUsers(page = 1, limit = 10) {
  const res = await api.get(`/api/user/users`, {
    params: { page, limit },
  });
  return res.data;
}

export async function deleteUserByAdmin(id: string) {
  await api.delete(`/api/admin/${id}`);
}

export async function banUser(id: string) {
  await api.patch(`/api/user/ban/${id}`, {});
}

export async function unbanUser(id: string) {
  await api.patch(`/api/user/unban/${id}`, {});
}

export async function getAllAgents() {
  const res = await api.get(`/api/admin/agents`);
  return res.data;
}

export async function getAllBannedUsers() {
  const res = await api.get(`/api/admin/banned`);
  return res.data;
}

export async function verifyUser(userId: string) {
  const res = await api.patch(`/api/user/verify/${userId}`, {});
  return res.data;
}

export async function rejectUser(userId: string, reason?: string) {
  const res = await api.patch(`/api/user/reject/${userId}`, { reason });
  return res.data;
}

export async function getUserStats() {
  const res = await api.get(`/api/user/stats`);
  return res.data;
}
