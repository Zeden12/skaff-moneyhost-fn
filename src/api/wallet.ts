import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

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

/**
 * Fetch wallet overview for authenticated user or company
 */
export async function getWalletOverview(): Promise<WalletOverviewResponse> {
  const res = await axios.get<WalletOverviewResponse>(
    `${API_URL}/api/wallet/my-wallet/overview`,
    { withCredentials: true }
  );
  return res.data;
}

/**
 * Fetch dashboard statistics for authenticated user
 */
export async function getDashboardStats(): Promise<DashboardStatsResponse> {
  const res = await axios.get<DashboardStatsResponse>(
    `${API_URL}/api/wallet/dashboard-stats`,
    { withCredentials: true }
  );
  return res.data;
}

/**
 * Fetch shares statistics for authenticated user
 */
export async function getSharesStats(): Promise<SharesStatsResponse> {
  const res = await axios.get<SharesStatsResponse>(
    `${API_URL}/api/wallet/shares-stats`,
    { withCredentials: true }
  );
  return res.data;
}

/**
 * Fetch recent activity for authenticated user
 */
export async function getRecentActivity(): Promise<RecentActivityResponse> {
  const res = await axios.get<RecentActivityResponse>(
    `${API_URL}/api/wallet/recent-activity`,
    { withCredentials: true }
  );
  return res.data;
}
