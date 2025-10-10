import { api, ApiResponse } from '../auth';

/**
 * Types for company savings API responses
 */
export interface SavingsBalance {
  totalSavings: number;
  totalDeposits: number;
  totalWithdrawals: number;
  pendingWithdrawals: number;
  availableBalance: number;
}

export interface SavingsTransaction {
  id?: string;
  _id?: string;
  type?: 'deposit' | 'withdrawal';
  transactionType?: 'deposit' | 'withdrawal';
  amount: number;
  description: string;
  status?: 'completed' | 'pending' | 'failed';
  createdAt: string;
  updatedAt: string;
  reference?: string;
  companyId?: string;
  savingsWithdrawalId?: string;
}

export interface WithdrawalRequest {
  id: string;
  _id: string;
  amount: number;
  reason: string;
  description?: string;
  status: 'pending' | 'admin_approved' | 'completed' | 'rejected';
  requestedAt: string;
  createdAt: string;
  processedAt?: string;
  adminApprovedAt?: Date;
  adminApprovedBy?: {
    firstName: string;
    lastName: string;
    email: string;
  };
  completedAt?: Date;
  rejectedAt?: Date;
  rejectionReason?: string;
  reference?: string;
}

export interface SavingsDepositRequest {
  amount: number;
  description?: string;
}

export interface SavingsWithdrawalRequest {
  amount: number;
  description?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * GET /api/company-savings/balance - Get company savings overview/balance
 */
export async function getSavingsOverview(): Promise<SavingsBalance> {
  try {
    // Get summary which contains all the data we need including pending withdrawals
    const summaryResponse = await api.get<ApiResponse<{
      companyName: string;
      currentSavingsBalance: number;
      totalDeposited: number;
      totalWithdrawn: number;
      pendingWithdrawals: number;
      transactionCount: number;
    }>>('/api/company-savings/summary');
    
    const summary = summaryResponse.data.data;
    
    // Construct complete SavingsBalance object
    return {
      totalSavings: summary.currentSavingsBalance,
      totalDeposits: summary.totalDeposited,
      totalWithdrawals: summary.totalWithdrawn,
      pendingWithdrawals: summary.pendingWithdrawals,
      availableBalance: summary.currentSavingsBalance - summary.pendingWithdrawals,
    };
  } catch (error) {
    // Fallback to just balance if summary fails
    const balanceResponse = await api.get<ApiResponse<{ savingsBalance: number }>>('/api/company-savings/balance');
    const currentBalance = balanceResponse.data.data.savingsBalance;
    
    return {
      totalSavings: currentBalance,
      totalDeposits: 0,
      totalWithdrawals: 0,
      pendingWithdrawals: 0,
      availableBalance: currentBalance,
    };
  }
}

/**
 * POST /api/company-savings/save - Deposit money to savings
 */
export async function depositToSavings(request: SavingsDepositRequest): Promise<SavingsTransaction> {
  const response = await api.post<ApiResponse<SavingsTransaction>>('/api/company-savings/save', request);
  return response.data.data;
}

/**
 * GET /api/company-savings/history - Get savings transaction history
 */
export async function getSavingsHistory(
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResponse<SavingsTransaction>> {
  const response = await api.get<ApiResponse<PaginatedResponse<SavingsTransaction>>>(
    `/api/company-savings/history?page=${page}&limit=${limit}`
  );
  return response.data.data;
}

/**
 * GET /api/company-savings/history - Get recent savings transactions
 */
export async function getRecentSavingsTransactions(): Promise<SavingsTransaction[]> {
  const response = await api.get<ApiResponse<SavingsTransaction[]>>('/api/company-savings/history');
  
  // Transform backend response to match frontend interface
  return response.data.data.map(transaction => ({
    ...transaction,
    id: transaction._id || transaction.id || '', // Use _id as id
    type: transaction.transactionType || transaction.type || 'deposit', // Map transactionType to type
    status: transaction.status || 'completed', // Default to completed if no status
  }));
}

/**
 * POST /api/company-savings-withdrawal/request - Request withdrawal from savings
 */
export async function requestSavingsWithdrawal(request: SavingsWithdrawalRequest): Promise<WithdrawalRequest> {
  const response = await api.post<ApiResponse<WithdrawalRequest>>('/api/company-savings-withdrawal/request', request);
  return response.data.data;
}

/**
 * GET /api/company-savings-withdrawal/history - Get withdrawal request history
 */
export async function getWithdrawalRequests(
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResponse<WithdrawalRequest>> {
  const response = await api.get<ApiResponse<PaginatedResponse<WithdrawalRequest>>>(
    `/api/company-savings-withdrawal/history?page=${page}&limit=${limit}`
  );
  return response.data.data;
}

/**
 * GET /api/company-savings-withdrawal/pending - Get pending withdrawal requests
 */
export async function getPendingWithdrawals(): Promise<WithdrawalRequest[]> {
  const response = await api.get<ApiResponse<WithdrawalRequest[]>>('/api/company-savings-withdrawal/pending');
  return response.data.data;
}

/**
 * PUT /api/company-savings-withdrawal/:id - Update withdrawal request status (admin only)
 */
export async function updateWithdrawalRequest(
  id: string,
  status: 'approved' | 'rejected',
  rejectionReason?: string
): Promise<WithdrawalRequest> {
  const response = await api.put<ApiResponse<WithdrawalRequest>>(
    `/api/company-savings-withdrawal/${id}`,
    { status, rejectionReason }
  );
  return response.data.data;
}

/**
 * DELETE /api/company-savings-withdrawal/:id - Cancel withdrawal request (if pending)
 */
export async function cancelWithdrawalRequest(id: string): Promise<void> {
  await api.delete(`/api/company-savings-withdrawal/${id}`);
}