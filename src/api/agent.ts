// src/api/agent.ts

import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;

export interface AgentApiResponse {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string;
  role: string;
  isVerified: boolean;
  isEmailVerified: boolean;
  isBanned: boolean;
  createdAt: string;
  updatedAt: string;
  profileShareId?: string;
  wallet?: string;
  [key: string]: unknown;
}

export interface AgentListResponse {
  agents: AgentApiResponse[];
  page: number;
  limit: number;
  totalPages: number;
  total: number;
  success: boolean;
}

export async function fetchAgents(params: Record<string, string | number> = {}): Promise<AgentListResponse> {
  const query = new URLSearchParams(params as Record<string, string>).toString();
  const res = await axios.get(`${BASE_URL}/api/user/agents?${query}`, { withCredentials: true });
  const data = res.data;
  return {
    agents: (data.data || []).map((agent: AgentApiResponse) => ({
      ...agent,
      name: `${agent.firstName} ${agent.lastName}`,
      status: agent.isBanned ? "disabled" : "enabled",
    })),
    page: data.page,
    limit: data.limit,
    totalPages: data.totalPages,
    total: data.total,
    success: data.success,
  };
}

export interface AgentData {
  branchName: string;
  location: string;
  email: string;
  phone: string;
}

export async function createAgent(agentData: AgentData) {
  const res = await axios.post(`${BASE_URL}/api/agent`, agentData, { withCredentials: true });
  return res.data; // returns { success, data, message }
}

export async function updateAgent(agentId: string, agentData: AgentData) {
  const res = await axios.put(`${BASE_URL}/api/user/agents/${agentId}`, agentData, { withCredentials: true });
  return res.data;
}

export async function deleteAgent(agentId: string) {
  const res = await axios.delete(`${BASE_URL}/api/user/agents/${agentId}`, { withCredentials: true });
  return res.data;
}
/**
 * Fetch all active agents for user deposit selection
 */
/**
 * Fetch all active agents for user deposit selection
 */
export async function getActiveAgents(): Promise<{
  _id: string;
  branchName: string;
  email: string;
  user: string;
}[]> {
  const res = await axios.get(`${BASE_URL}/api/agent`, { withCredentials: true });
  const raw = res.data.data as any[];
  return raw.map((a) => ({
    _id: a._id,
    branchName: a.branchName,
    email: a.email,
    user: a.user as string,
  }));
}
