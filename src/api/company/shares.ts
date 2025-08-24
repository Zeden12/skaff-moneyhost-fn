import { api, ApiResponse } from '../auth';

/**
 * Interface for a single investment option (share offering)
 */
export interface InvestmentOption {
	_id: string;
	duration: number;
	interestRate: number;
	minInvestment: number;
	maxInvestment: number;
}

/**
 * Response data for company shares endpoint
 */
export interface CompanySharesResponse {
	roundId: string | null;
	title: string | null;
	sharePrice: number;
	totalShares: number;
	availableShares: number;
	soldShares: number;
	totalInvestmentAmount: number;
	investmentOptions: InvestmentOption[];
}

/**
 * GET /api/company/shares
 * Retrieves the current share round stats and investment options
 */
export async function getCompanyShares(
): Promise<CompanySharesResponse> {
	const response = await api.get<
		ApiResponse<CompanySharesResponse>
	>('/api/company/shares/current');
	return response.data.data;
}
