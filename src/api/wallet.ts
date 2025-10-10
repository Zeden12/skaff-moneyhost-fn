import { api } from "./auth";

export interface WalletOverviewResponse {
  success: boolean;
  data: {
    availableBalance: number;
    totalDeposited: number;
    totalWithdrawn: number;
    totalSavings?: number;
    lastUpdated?: string;
  };
  message: string;
}

export interface DashboardStatsResponse {
  success: boolean;
  data: {
    walletBalance: number;
    interestEarned: number;
    totalSharesOwned: number;
  };
  message: string;
}

export interface SharesStatsResponse {
  success: boolean;
  data: {
    totalSharesOwned: number;
    totalInvested: number;
    totalLifetimeInvestment: number;
    interestEarned: number;
  };
  message: string;
}

export interface RecentActivityResponse {
  success: boolean;
  data: {
    type: string;
    description: string;
    amount: string;
    date: string;
  }[];
  message: string;
}

export interface ActiveInvestmentsResponse {
  success: boolean;
  data: {
    company: string;
    shares: number;
    price: number;
    nextPayout: string;
  }[];
  message: string;
}

export interface UpcomingPayoutsResponse {
  success: boolean;
  data: {
    investment: string;
    amount: number;
    date: string;
  }[];
  message: string;
}

/**
 * Fetch wallet overview for authenticated user or company
 */
export async function getWalletOverview(): Promise<WalletOverviewResponse> {
  const res = await api.get<WalletOverviewResponse>(
    `/api/wallet/my-wallet/overview`
  );
  return res.data;
}

/**
 * Fetch dashboard statistics for authenticated user
 */
export async function getDashboardStats(): Promise<DashboardStatsResponse> {
  const res = await api.get<DashboardStatsResponse>(
    `/api/wallet/dashboard-stats`
  );
  return res.data;
}

/**
 * Fetch shares statistics for authenticated user
 */
export async function getSharesStats(): Promise<SharesStatsResponse> {
  const res = await api.get<SharesStatsResponse>(
    `/api/wallet/shares-stats`
  );
  return res.data;
}

/**
 * Fetch recent activity for authenticated user
 */
export async function getRecentActivity(): Promise<RecentActivityResponse> {
  const res = await api.get<RecentActivityResponse>(
    `/api/wallet/recent-activity`
  );
  return res.data;
}

/**
 * Fetch active investments for authenticated user
 */
export async function getActiveInvestments(): Promise<ActiveInvestmentsResponse> {
  const res = await api.get<ActiveInvestmentsResponse>(
    `/api/wallet/active-investments`
  );
  return res.data;
}

/**
 * Fetch upcoming payouts for authenticated user
 */
export async function getUpcomingPayouts(): Promise<UpcomingPayoutsResponse> {
  const res = await api.get<UpcomingPayoutsResponse>(
    `/api/wallet/upcoming-payouts`
  );
  return res.data;
}
