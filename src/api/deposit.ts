import { api, ApiResponse } from './auth';

/**
 * Submit a deposit request for a user to an agent.
 */
export async function submitDeposit(amount: number, agentUserId: string): Promise<any> {
  const res = await api.post<ApiResponse<any>>('/api/deposit', { amount, agentUserId });
  return res.data.data;
}

/**
 * Approve a pending deposit for authenticated agent with OTP
 */
export async function approveDeposit(
  depositId: string,
  otp: string
): Promise<any> {
  const res = await api.post<ApiResponse<any>>(
    `/api/deposit/${depositId}/approve`,
    { otp }
  );
  return res.data;
}

/**
 * Fetch pending deposits for authenticated agent
 */
export async function getAgentPendingDeposits(
  page: number = 1,
  limit: number = 10
): Promise<any> {
  const res = await api.get<ApiResponse<any>>(
    `/api/deposit/agent/pending?page=${page}&limit=${limit}`
  );
  return res.data;
}

/**
 * Fetch pending deposits for authenticated user
 */
export async function getUserPendingDeposits(
  page: number = 1,
  limit: number = 10
): Promise<any> {
  const res = await api.get<ApiResponse<any>>(
    `/api/deposit/pending?page=${page}&limit=${limit}`
  );
  return res.data;
}
