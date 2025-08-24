import { api, ApiResponse } from '../auth';

/**
 * Types for company dashboard API responses
 */
export interface DashboardStats {
  walletBalance: number;
  sharesSold: number;
  sharesRemaining: number;
  totalShares: number;
  totalInvestors: number;
}

export interface UpcomingPayout {
  investmentId: string;
  investor: {
    name: string;
    email: string;
    userId: string;
  };
  nextPayoutDate: string;
  interestAmount: number;
  principalAmount: number;
  sharesOwned: number;
  interestRate: number;
  investmentDuration: number;
  daysUntilPayout: number;
  investmentDate: string;
  lastPayoutDate?: string;
  roundInfo: {
    title: string;
    sharePrice: number;
  };
  globalPeriod: {
    title: string;
  };
}

export interface RecentTransaction {
  id: string;
  amount: number;
  type: string;
  direction: 'incoming' | 'outgoing';
  otherParty: {
    name: string;
    email: string;
  };
  description: string;
  status: string;
  date: string;
  reference: string;
}

/**
 * GET /api/company/dashboard
 */
export async function getCompanyDashboard(): Promise<DashboardStats> {
  const response = await api.get<ApiResponse<DashboardStats>>('/api/company/dashboard');
  return response.data.data;
}

/**
 * GET /api/company/payouts/upcoming?limit=5
 */
export async function getCompanyUpcomingPayouts(
  limit: number = 5
): Promise<UpcomingPayout[]> {
  const response = await api.get<ApiResponse<{ payouts: UpcomingPayout[]; count: number }>>(
    `/api/company/payouts/upcoming?limit=${limit}`
  );
  return response.data.data.payouts;
}

/**
 * GET /api/company/transactions/recent?limit=5
 */
export async function getCompanyRecentTransactions(
  limit: number = 5
): Promise<RecentTransaction[]> {
  const response = await api.get<ApiResponse<{ transactions: RecentTransaction[]; count: number }>>(
    `/api/company/transactions/recent?limit=${limit}`
  );
  return response.data.data.transactions;
}
