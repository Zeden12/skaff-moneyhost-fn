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
 * GET /api/company/investments/summary
 */
export async function getCompanyInvestmentSummary(
): Promise<CompanyInvestmentSummary> {
  const response = await api.get<ApiResponse<CompanyInvestmentSummary>>(
    '/api/company/investments/summary'
  );
  return response.data.data;
}
