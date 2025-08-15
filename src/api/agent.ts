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
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string;
  role?: string;
  isVerified?: boolean;
  isEmailVerified?: boolean;
  isBanned?: boolean;
  profileShareId?: string;
  wallet?: string;
  [key: string]: unknown;
}

export async function createAgent(agentData: AgentData) {
  const res = await fetch(`${BASE_URL}/api/user/agents`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(agentData),
  });
  if (!res.ok) throw new Error("Failed to create agent");
  return res.json();
}

export async function updateAgent(agentId: string, agentData: AgentData) {
  const res = await fetch(`${BASE_URL}/api/user/agents/${agentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(agentData),
  });
  if (!res.ok) throw new Error("Failed to update agent");
  return res.json();
}

export async function deleteAgent(agentId: string) {
  const res = await fetch(`${BASE_URL}/api/user/agents/${agentId}`, {
    method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete agent");
  return res.json();
}
