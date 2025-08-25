import { api, ApiResponse } from './auth';

/**
 * Submit a withdrawal request for a user to an agent.
 */
export async function submitWithdrawal(amount: number, agentUserId: string): Promise<any> {
const res = await api.post<ApiResponse<any>>(
    '/api/withdrawal',
    { amount, agentUserId },
    { withCredentials: true }
);
  return res.data.data;
}
