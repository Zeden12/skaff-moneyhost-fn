import { api } from './auth';

export interface WalletStats {
  totalSystemBalance: {
    amount: number;
    label: string;
    description: string;
  };
  pendingTransactions: {
    count: number;
    amount: number;
    label: string;
    description: string;
  };
  todayTransactionVolume: {
    count: number;
    amount: number;
    label: string;
    description: string;
  };
}

export const getAdminWalletStats = async (): Promise<WalletStats> => {
  const response = await api.get('/api/admin/wallet-stats');
  return response.data.data;
};

export interface AdminTransaction {
  id: string;
  date: string;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'fee';
  status: 'success' | 'pending' | 'failed';
  reference: string;
  description: string;
  userId?: string;
  companyId?: string;
}

export interface UserWalletData {
  availableBalance: number;
  totalDeposited: number;
  totalWithdrawn: number;
  lastUpdated?: string;
}

export interface UserInvestment {
  id: string;
  companyName: string;
  sharesOwned: number;
  investedAmount: number;
  currentValue: number;
  interestEarned: number;
  status: string;
  investmentDate: string;
}

export interface UserInvestmentSummary {
  totalInvested: number;
  totalCurrentValue: number;
  totalProfit: number;
  totalSharesOwned: number;
  activeInvestments: number;
}

export const getUserWallet = async (userId: string): Promise<UserWalletData> => {
  const response = await api.get(`/api/user/${userId}/wallet`);
  return response.data.data;
};

export const getUserInvestments = async (userId: string): Promise<UserInvestment[]> => {
  const response = await api.get(`/api/user/${userId}/investments`);
  return response.data.data;
};

export const getUserInvestmentSummary = async (userId: string): Promise<UserInvestmentSummary> => {
  const response = await api.get(`/api/user/${userId}/investment-summary`);
  return response.data.data;
};
