import { useQuery } from '@tanstack/react-query';
import { fetchInvestmentOpportunities } from '../api/investmentOpportunities';

export function useInvestmentOpportunities(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['investmentOpportunities', params],
    queryFn: () => fetchInvestmentOpportunities(params),
    staleTime: 1000 * 60 * 5,
  });
}
