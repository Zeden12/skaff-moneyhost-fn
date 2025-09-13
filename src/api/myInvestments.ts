import { api } from './auth';

export const fetchMyInvestments = async (page: number, limit: number) => {
  const response = await api.get(`/api/investments/my-investments`, {
    params: { page, limit },
  });
  return response.data;
};
