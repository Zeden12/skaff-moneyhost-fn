import { useQuery } from '@tanstack/react-query';
import { fetchInvestors } from '../api/investors';

export function useInvestors(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['investors', params],
    queryFn: () => fetchInvestors(params),
    staleTime: 1000 * 60 * 5,
  });
}
