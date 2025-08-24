import axios from 'axios';

export const fetchMyInvestments = async (page: number, limit: number) => {
  const response = await axios.get(`/api/investments/my-investments`, {
    params: { page, limit },
  });
  return response.data;
};
