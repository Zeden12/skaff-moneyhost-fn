import { api } from './auth';

export interface GlobalInvestmentPeriod {
  _id: string;
  title: string;
  description?: string;
  investmentStartDate: string;
  investmentEndDate: string;
  status: 'upcoming' | 'active' | 'closed' | 'completed';
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGlobalPeriodData {
  title: string;
  description?: string;
  investmentStartDate: string;
  investmentEndDate: string;
}

export interface UpdateGlobalPeriodData {
  title?: string;
  description?: string;
  investmentStartDate?: string;
  investmentEndDate?: string;
  status?: string;
}

export interface GlobalPeriodStats {
  period: GlobalInvestmentPeriod;
  totalCompanies: number;
  totalInvestors: number;
  totalInvested: number;
  averageInvestment: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  count?: number;
}

// Get all global investment periods
export const getGlobalPeriods = async (filters?: {
  status?: string;
  isActive?: boolean;
}) => {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.isActive !== undefined) params.append('isActive', filters.isActive.toString());
  
  const response = await api.get<ApiResponse<GlobalInvestmentPeriod[]>>(
    `/api/global-periods${params.toString() ? '?' + params.toString() : ''}`
  );
  return response.data;
};

// Get the current active global period
export const getActiveGlobalPeriod = async () => {
  const response = await api.get<ApiResponse<GlobalInvestmentPeriod | null>>('/api/global-periods/active');
  return response.data;
};

// Get global period statistics
export const getGlobalPeriodStats = async () => {
  const response = await api.get<ApiResponse<GlobalPeriodStats>>('/api/global-periods/stats');
  return response.data;
};

// Create a new global investment period
export const createGlobalPeriod = async (data: CreateGlobalPeriodData) => {
  const response = await api.post<ApiResponse<GlobalInvestmentPeriod>>('/api/global-periods', data);
  return response.data;
};

// Update a global investment period
export const updateGlobalPeriod = async (periodId: string, data: UpdateGlobalPeriodData) => {
  const response = await api.put<ApiResponse<GlobalInvestmentPeriod>>(`/api/global-periods/${periodId}`, data);
  return response.data;
};

// Activate a global investment period
export const activateGlobalPeriod = async (periodId: string) => {
  const response = await api.post<ApiResponse<GlobalInvestmentPeriod>>(`/api/global-periods/${periodId}/activate`);
  return response.data;
};

// Delete a global investment period
export const deleteGlobalPeriod = async (periodId: string) => {
  const response = await api.delete<ApiResponse<void>>(`/api/global-periods/${periodId}`);
  return response.data;
};

// Update global period statuses (automated)
export const updateGlobalPeriodStatuses = async () => {
  const response = await api.post<ApiResponse<void>>('/api/global-periods/update-statuses');
  return response.data;
};
