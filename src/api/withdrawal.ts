import { api, ApiResponse } from './auth';

/**
 * Submit a withdrawal request for a user to an agent.
 */
export async function submitWithdrawal(amount: number, agentUserId: string): Promise<any> {
const res = await api.post<ApiResponse<any>>(
    '/api/withdrawal',
    { amount, agentUserId }
);
  return res.data.data;
}

/**
 * Fetch pending withdrawals for authenticated agent
 */
export async function getAgentPendingWithdrawals(
  page: number = 1,
  limit: number = 10
): Promise<any> {
  const res = await api.get<ApiResponse<any>>(
    `/api/withdrawal/agent/pending?page=${page}&limit=${limit}`
  );
  return res.data;
}
 
/**
 * Fetch pending withdrawals for authenticated user
 */
export async function getUserPendingWithdrawals(
  page: number = 1,
  limit: number = 10
): Promise<any> {
  const res = await api.get<ApiResponse<any>>(
    `/api/withdrawal/pending?page=${page}&limit=${limit}`
  );
  return res.data;
}

/**
 * Approve a pending withdrawal for authenticated agent with OTP
 */
export async function approveWithdrawal(
  withdrawalId: string,
  otp: string
): Promise<any> {
  const res = await api.post<ApiResponse<any>>(
    `/api/withdrawal/${withdrawalId}/approve-agent`,
    { otp }
  );
  return res.data;
}

/**
 * Fetch pending withdrawals for admin approval
 */
export async function getAdminPendingWithdrawals(
  page: number = 1,
  limit: number = 10
): Promise<ApiResponse<any>> {
  const res = await api.get<ApiResponse<any>>(
    `/api/withdrawal/admin/pending?page=${page}&limit=${limit}`
  );
  return res.data.data;
}
/**
 * Approve a pending withdrawal as admin with OTP
 */
export async function approveWithdrawalAdmin(
  withdrawalId: string,
  otp: string
): Promise<ApiResponse<any>> {
  const res = await api.post<ApiResponse<any>>(
    `/api/withdrawal/${withdrawalId}/approve-admin`,
    { otp }
  );
  return res.data;
}
/**
 * Reject a pending withdrawal as admin with OTP
 */
export async function rejectWithdrawalAdmin(
  withdrawalId: string,
  otp: string
): Promise<ApiResponse<any>> {
  const res = await api.post<ApiResponse<any>>(
    `/api/withdrawal/${withdrawalId}/reject-admin`,
    { otp },
    { withCredentials: true }
  );
  return res.data;
}
