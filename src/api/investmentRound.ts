import { api } from './auth';

export interface InvestmentOption {
  duration: 3 | 6 | 12 | 24;
  interestRate: number;
  minInvestment: number;
  maxInvestment?: number;
}

export interface InvestmentRound {
  _id: string;
  companyId: {
    _id: string;
    name: string;
    type: string;
    location: string;
  };
  globalPeriodId: string;
  title: string;
  description?: string;
  sharePrice: number;
  investmentOptions: InvestmentOption[];
  status: 'upcoming' | 'active' | 'closed' | 'matured' | 'paid_out';
  totalShares: number;
  availableShares: number;
  soldShares: number;
  totalInvestmentAmount: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInvestmentRoundData {
  companyId: string;
  title: string;
  description?: string;
  sharePrice: number;
  totalShares: number;
  investmentOptions: InvestmentOption[];
}

export interface UpdateInvestmentRoundData {
  title?: string;
  description?: string;
  sharePrice?: number;
  totalShares?: number;
  investmentOptions?: InvestmentOption[];
  status?: string;
}

export interface InvestmentRoundStats {
  round: InvestmentRound;
  totalInvestors: number;
  totalInvested: number;
  averageInvestment: number;
  sharesUtilization: number; // percentage of shares sold
}

export interface CompanyInvestmentStats {
  companyId: string;
  totalRounds: number;
  totalInvestors: number;
  totalInvested: number;
  averageInvestment: number;
  activeRounds: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  count?: number;
}

// Get all investment rounds
export const getInvestmentRounds = async (filters?: {
  status?: string;
  companyId?: string;
  globalPeriodId?: string;
}) => {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.companyId) params.append('companyId', filters.companyId);
  if (filters?.globalPeriodId) params.append('globalPeriodId', filters.globalPeriodId);
  
  const response = await api.get<ApiResponse<InvestmentRound[]>>(
    `/api/investment-rounds${params.toString() ? '?' + params.toString() : ''}`
  );
  return response.data;
};

// Get the current active investment round
export const getActiveInvestmentRound = async () => {
  const response = await api.get<ApiResponse<InvestmentRound | null>>('/api/investment-rounds/active');
  return response.data;
};

// Get investment round by ID
export const getInvestmentRoundById = async (roundId: string) => {
  const response = await api.get<ApiResponse<InvestmentRound>>(`/api/investment-rounds/${roundId}`);
  return response.data;
};

// Get investment round statistics
export const getInvestmentRoundStats = async (roundId: string) => {
  const response = await api.get<ApiResponse<InvestmentRoundStats>>(`/api/investment-rounds/${roundId}/stats`);
  return response.data;
};

// Create a new investment round
export const createInvestmentRound = async (data: CreateInvestmentRoundData) => {
  const response = await api.post<ApiResponse<InvestmentRound>>('/api/investment-rounds', data);
  return response.data;
};

// Update an investment round
export const updateInvestmentRound = async (roundId: string, data: UpdateInvestmentRoundData) => {
  const response = await api.put<ApiResponse<InvestmentRound>>(`/api/investment-rounds/${roundId}`, data);
  return response.data;
};

// Update share price
export const updateSharePrice = async (roundId: string, sharePrice: number) => {
  const response = await api.put<ApiResponse<InvestmentRound>>(`/api/investment-rounds/${roundId}/share-price`, {
    sharePrice
  });
  return response.data;
};

// Delete an investment round
export const deleteInvestmentRound = async (roundId: string) => {
  const response = await api.delete<ApiResponse<void>>(`/api/investment-rounds/${roundId}`);
  return response.data;
};

// Update investment round statuses (automated)
export const updateInvestmentRoundStatuses = async () => {
  const response = await api.post<ApiResponse<void>>('/api/investment-rounds/update-statuses');
  return response.data;
};

// Get investment rounds for a specific company
export const getCompanyInvestmentRounds = async (companyId: string) => {
  const response = await api.get<ApiResponse<InvestmentRound[]>>(`/api/investment-rounds/companies/${companyId}`);
  return response.data;
};

// Get company investment statistics
export const getCompanyInvestmentStats = async (companyId: string) => {
  const response = await api.get<ApiResponse<CompanyInvestmentStats>>(`/api/investment-rounds/companies/${companyId}/stats`);
  return response.data;
};
