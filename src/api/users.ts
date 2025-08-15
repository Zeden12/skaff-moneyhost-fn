import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getAllUsers() {
  const res = await axios.get(`${API_URL}/api/user/users`, { withCredentials: true });
  return res.data.data;
}

export async function deleteUserByAdmin(id: string) {
  await axios.delete(`${API_URL}/admin/${id}`, { withCredentials: true });
}

export async function banUser(id: string) {
  await axios.patch(`${API_URL}/admin/ban/${id}`, {}, { withCredentials: true });
}

export async function unbanUser(id: string) {
  await axios.patch(`${API_URL}/admin/unban/${id}`, {}, { withCredentials: true });
}

export async function getAllAgents() {
  const res = await axios.get(`${API_URL}/admin/agents`, { withCredentials: true });
  return res.data;
}

export async function getAllBannedUsers() {
  const res = await axios.get(`${API_URL}/admin/banned`, { withCredentials: true });
  return res.data;
}
