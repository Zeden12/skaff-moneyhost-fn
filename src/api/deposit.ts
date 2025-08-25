import { api, ApiResponse } from './auth';

/**
 * Submit a deposit request for a user to an agent.
 */
export async function submitDeposit(amount: number, agentUserId: string): Promise<any> {
  const res = await api.post<ApiResponse<any>>('/api/deposit', { amount, agentUserId });
  return res.data.data;
}
