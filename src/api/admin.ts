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
