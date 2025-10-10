import { api, ApiResponse } from '../auth';

/**
 * Types for admin company savings withdrawal management
 */
export interface AdminCompanySavingsWithdrawal {
  _id: string;
  id?: string;
  companyId: {
    _id: string;
    name: string;
    email: string;
    type?: string;
    location?: string;
    savingsBalance?: number;
  };
  agentUserId?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  amount: number;
  status: 'pending' | 'admin_approved' | 'completed' | 'rejected';
  description?: string;
  adminApprovedAt?: string;
  adminApprovedBy?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  completedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompanySavingsWithdrawalApprovalRequest {
  withdrawalId: string;
  rejectionReason?: string;
}

export interface CompanySavingsWithdrawalRejectionRequest {
  withdrawalId: string;
  rejectionReason: string;
}

export interface PaginatedCompanySavingsWithdrawals {
  data: AdminCompanySavingsWithdrawal[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * GET /api/company-savings-withdrawal/admin/requests - Get all company savings withdrawal requests for admin
 */
export async function getAdminCompanySavingsWithdrawals(
  page: number = 1,
  limit: number = 10,
  status?: 'pending' | 'admin_approved' | 'completed' | 'rejected'
): Promise<AdminCompanySavingsWithdrawal[]> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  
  if (status) {
    params.append('status', status);
  }

  const response = await api.get<ApiResponse<AdminCompanySavingsWithdrawal[]>>(
    `/api/company-savings-withdrawal/admin/requests?${params.toString()}`
  );
  return response.data.data;
}

/**
 * GET /api/company-savings-withdrawal/admin/requests (pending only) - Get pending company savings withdrawals
 */
export async function getPendingCompanySavingsWithdrawals(
  page: number = 1,
  limit: number = 10
): Promise<AdminCompanySavingsWithdrawal[]> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    status: 'pending'
  });

  const response = await api.get<ApiResponse<AdminCompanySavingsWithdrawal[]>>(
    `/api/company-savings-withdrawal/admin/requests?${params.toString()}`
  );
  return response.data.data;
}

/**
 * PUT /api/company-savings-withdrawal/admin/requests/:withdrawalId/approve - Approve company savings withdrawal
 */
export async function approveCompanySavingsWithdrawal(
  withdrawalId: string
): Promise<AdminCompanySavingsWithdrawal> {
  const response = await api.put<ApiResponse<AdminCompanySavingsWithdrawal>>(
    `/api/company-savings-withdrawal/admin/requests/${withdrawalId}/approve`
  );
  return response.data.data;
}

/**
 * PUT /api/company-savings-withdrawal/admin/requests/:withdrawalId/reject - Reject company savings withdrawal
 */
export async function rejectCompanySavingsWithdrawal(
  withdrawalId: string,
  rejectionReason: string
): Promise<AdminCompanySavingsWithdrawal> {
  const response = await api.put<ApiResponse<AdminCompanySavingsWithdrawal>>(
    `/api/company-savings-withdrawal/admin/requests/${withdrawalId}/reject`,
    { rejectionReason }
  );
  return response.data.data;
}

/**
 * GET /api/company-savings-withdrawal/admin/requests/:withdrawalId - Get company savings withdrawal details
 */
export async function getCompanySavingsWithdrawalDetails(
  withdrawalId: string
): Promise<AdminCompanySavingsWithdrawal> {
  const response = await api.get<ApiResponse<AdminCompanySavingsWithdrawal>>(
    `/api/company-savings-withdrawal/admin/requests/${withdrawalId}`
  );
  return response.data.data;
}

/**
 * Helper function to format currency for display
 */
export const formatCompanySavingsCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Helper function to format status display text
 */
export const formatWithdrawalStatus = (status: string): string => {
  switch (status) {
    case 'pending':
      return 'Pending Review';
    case 'admin_approved':
      return 'Admin Approved';
    case 'completed':
      return 'Completed';
    case 'rejected':
      return 'Rejected';
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
};

/**
 * Helper function to get status color class
 */
export const getWithdrawalStatusColor = (status: string): string => {
  switch (status) {
    case 'pending':
      return 'yellow';
    case 'admin_approved':
      return 'blue';
    case 'completed':
      return 'green';
    case 'rejected':
      return 'red';
    default:
      return 'gray';
  }
};