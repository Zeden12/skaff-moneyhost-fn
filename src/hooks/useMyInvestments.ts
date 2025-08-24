import { useQuery } from '@tanstack/react-query';
import { fetchMyInvestments } from '../api/myInvestments';

export const useMyInvestments = ({ page, limit }: { page: number; limit: number }) => {
  return useQuery(['myInvestments', page, limit], () => fetchMyInvestments(page, limit));
};
