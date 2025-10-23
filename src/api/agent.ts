

import { api } from "./auth";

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
  agentStatus?: 'invited' | 'registered' | 'unknown';
  branchName?: string;
  location?: string;
  agentPhone?: string;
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
  const res = await api.get(`/api/user/agents?${query}`);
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

export interface AgentInviteDetails {
  branchName: string;
  location: string;
  phone: string;
  email: string;
}

export interface AgentStats {
  totalAgents: number;
  registeredAgents: number;
  pendingInvitations: number;
  expiredInvitations: number;
}

export interface AgentData {
  branchName: string;
  location: string;
  email: string;
  phone: string;
}

export async function fetchAgentStats(): Promise<AgentStats> {
  const res = await api.get('/api/user/agents/stats');
  if (res.data.success && res.data.data) {
    return res.data.data;
  }
  throw new Error(res.data.message || "Failed to fetch agent statistics");
}

export async function fetchAgentInviteDetails(agentId: string, token: string): Promise<AgentInviteDetails> {
  const res = await api.get(`/api/agent/invite-details?agentId=${agentId}&token=${token}`);
  if (res.data.success && res.data.data) {
    return res.data.data;
  }
  throw new Error(res.data.message || "Failed to fetch invite details");
}

export async function createAgent(agentData: AgentData) {
  const res = await api.post(`/api/agent`, agentData);
  return res.data; // returns { success, data, message }
}

export async function updateAgent(agentId: string, agentData: AgentData) {
  const res = await api.put(`/api/agent/${agentId}`, agentData);
  return res.data;
}

export async function deleteAgent(agentId: string) {
  const res = await api.delete(`/api/agent/${agentId}`);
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
  const res = await api.get("/api/agent");
  const raw = res.data.data as AgentApiResponse[];
  return raw.map((a) => ({
    _id: a._id,
    branchName: a.branchName as string,
    email: a.email,
    user: a.user as string,
  }));
}
/**
 * Fetch agent dashboard data
 */
export interface AgentDashboardData {
  totalDeposits: number;
  totalWithdrawals: number;
  usersServed: number;
}

export async function fetchAgentDashboard(): Promise<AgentDashboardData> {
  const res = await api.get("/api/agent/dashboard");
  if (res.data.success && res.data.data) {
    return res.data.data;
  }
  throw new Error(res.data.message || "Failed to fetch dashboard data");
}

export interface AgentTransactionStats {
  totalDepositsProcessed: number;
  totalWithdrawalsProcessed: number;
  depositsApproved: number;
  withdrawalsApproved: number;
}

export async function fetchAgentTransactionStats(agentId: string): Promise<AgentTransactionStats> {
  const res = await api.get(`/api/agent/transaction-stats/${agentId}`);
  if (res.data.success && res.data.data) {
    return res.data.data;
  }
  throw new Error(res.data.message || "Failed to fetch agent transaction statistics");
}

/**
 * Get current agent's details (for logged-in agent)
 */
export async function getCurrentAgent(): Promise<AgentApiResponse> {
  const res = await api.get('/api/agent/me');
  if (res.data.success && res.data.data) {
    return res.data.data;
  }
  throw new Error(res.data.message || "Failed to fetch current agent details");
}
