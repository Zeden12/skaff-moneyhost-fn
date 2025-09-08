
import axios from "axios";

export async function getAllUsers(page = 1, limit = 10) {
  const API_URL = import.meta.env.VITE_API_URL;
  const res = await axios.get(`${API_URL}/api/user/users`, {
    params: { page, limit },
    withCredentials: true,
  });
  return res.data;
}

export async function deleteUserByAdmin(id: string) {
  const API_URL = import.meta.env.VITE_API_URL;
  await axios.delete(`${API_URL}/admin/${id}`, { withCredentials: true });
}

export async function banUser(id: string) {
  const API_URL = import.meta.env.VITE_API_URL;
  await axios.patch(`${API_URL}/admin/ban/${id}`, {}, { withCredentials: true });
}

export async function unbanUser(id: string) {
  const API_URL = import.meta.env.VITE_API_URL;
  await axios.patch(`${API_URL}/admin/unban/${id}`, {}, { withCredentials: true });
}

export async function getAllAgents() {
  const API_URL = import.meta.env.VITE_API_URL;
  const res = await axios.get(`${API_URL}/admin/agents`, { withCredentials: true });
  return res.data;
}

export async function getAllBannedUsers() {
  const API_URL = import.meta.env.VITE_API_URL;
  const res = await axios.get(`${API_URL}/admin/banned`, { withCredentials: true });
  return res.data;
}
