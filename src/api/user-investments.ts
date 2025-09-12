import { api } from './auth';

// Get investment opportunities for users
export const getInvestmentOpportunities = async () => {
  return api.get('/api/investments/opportunities');
};

// Purchase shares in a company
export const purchaseShares = async (payload: {
  companyId: string;
  investmentDuration: number;
  investmentAmount: number;
}) => {
  return api.post('/api/investments/purchase', payload);
};

// Get user's investment portfolio
export const getUserInvestments = async (params?: {
  page?: number;
  limit?: number;
  status?: string;
}) => {
  return api.get('/api/investments/my-investments', { params });
};

// Get specific investment details
export const getInvestmentById = async (investmentId: string) => {
  return api.get(`/api/investments/${investmentId}`);
};

// Calculate potential returns
export const calculatePotentialReturns = async (params: {
  companyId: string;
  investmentAmount: number;
  investmentDuration: number;
}) => {
  return api.get('/api/investments/calculate-returns', { params });
};
