import { api, ApiResponse } from '../auth';

/**
 * Per-investor summary data
 */
// Per-investor full investment data returned from the backend
export type InvestorSummary = any;

/**
 * Company investment summary response
 */
export interface CompanyInvestmentSummary {
  totalInvested: number;
  totalSharesSold: number;
  totalInvestors: number;
  investors: any[];
}

/**
 * Full investment data for company payouts
 */
export interface CompanyInvestmentItem {
  id: string;
  investor: string;
  email: string;
  sharesOwned: number;
  totalInvested: number;
  investmentDuration: number;
  interestRate: number;
  nextPayoutDate: string | null;
  lastPayoutDate: string;
  amountDue: number;
  status: 'active' | 'withdrawn' | 'cancelled';
  daysUntilPayout: number;
  totalInterestPaid: number;
  payoutHistory: any[];
  roundInfo: {
    title: string;
    sharePrice: number;
  };
  globalPeriod: {
    title: string;
  };
}

/**
 * GET /api/company/investments/summary
 */
export async function getCompanyInvestmentSummary(
): Promise<CompanyInvestmentSummary> {
  const response = await api.get<ApiResponse<CompanyInvestmentSummary>>(
    '/api/company/investments/summary'
  );
  return response.data.data;
}

/**
 * Company investment response structure from backend
 */
export interface CompanyInvestmentResponse {
  all: CompanyInvestmentItem[];
  upcoming: CompanyInvestmentItem[];
  past: CompanyInvestmentItem[];
  counts: {
    total: number;
    upcoming: number;
    past: number;
  };
}

/**
 * GET /api/company/investments/all
 */
export async function getCompanyAllInvestments(
): Promise<CompanyInvestmentResponse> {
  const response = await api.get<ApiResponse<CompanyInvestmentResponse>>(
    '/api/company/investments/all'
  );
  return response.data.data;
}
