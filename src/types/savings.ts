 export interface SavingsBalance {
  totalSavings: number;
  totalDeposits: number;
  totalWithdrawals: number;
  pendingWithdrawals: number;
  availableBalance: number;
}

export interface SavingsTransaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  description: string;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
  updatedAt: string;
}

export interface WithdrawalRequest {
  id: string;
  amount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
  rejectionReason?: string;
}

export interface SavingsDepositRequest {
  amount: number;
  description?: string;
}

export interface SavingsWithdrawalRequest {
  amount: number;
  reason: string;
}

export interface SavingsOverviewResponse {
  success: boolean;
  data: SavingsBalance;
  message?: string;
}

export interface SavingsTransactionsResponse {
  success: boolean;
  data: {
    transactions: SavingsTransaction[];
    total: number;
    page: number;
    limit: number;
  };
  message?: string;
}

export interface WithdrawalRequestsResponse {
  success: boolean;
  data: {
    requests: WithdrawalRequest[];
    total: number;
    page: number;
    limit: number;
  };
  message?: string;
}