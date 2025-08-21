import { useQuery } from '@tanstack/react-query';
import { fetchCompanyShares } from '../api/companyShares';

export function useCompanyShares(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['companyShares', params],
    queryFn: () => fetchCompanyShares(params),
    staleTime: 1000 * 60 * 5,
  });
}
