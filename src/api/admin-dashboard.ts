import { api, ApiResponse } from './auth';

export interface AdminDashboardStats {
  totalPlatformBalance: {
    value: number;
    change: string;
    isPositive: boolean;
  };
  totalActiveInvestments: {
    value: number;
    change: string;
    isPositive: boolean;
  };
  pendingWithdrawalsValue: {
    value: number;
    change: string;
    isPositive: boolean;
  };
  activeUsersCount: {
    value: number;
    change: string;
    isPositive: boolean;
  };
  companySavingsBalance: {
    value: number;
    change: string;
    isPositive: boolean;
  };
  companyBalance: {
    value: number;
    change: string;
    isPositive: boolean;
  };
}

export interface AdminDashboardDetails {
  totalCompanies: number;
  totalAgents: number;
  pendingVerifications: number;
  todayWithdrawals: number;
  timestamp: string;
}

/**
 * Get admin dashboard statistics
 */
export async function getAdminDashboardStats(): Promise<ApiResponse<AdminDashboardStats>> {
  const response = await api.get<ApiResponse<AdminDashboardStats>>('/api/admin/dashboard-stats');
  return response.data;
}

/**
 * Get additional admin dashboard details
 */
export async function getAdminDashboardDetails(): Promise<ApiResponse<AdminDashboardDetails>> {
  const response = await api.get<ApiResponse<AdminDashboardDetails>>('/api/admin/dashboard-details');
  return response.data;
}
