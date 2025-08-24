import axios from 'axios';

export interface Log {
  _id: string;
  actionType: string;
  performedBy: {
    email: string;
    role: string;
  };
  target: {
    email: string;
    role: string;
    name: string | null;
  };
  message: string;
  details: {
    loginTime: string;
    ipAddress: string;
    userAgent: string;
  };
  timestamp: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface LogsResponse {
  success: boolean;
  data: {
    logs: Log[];
    total: number;
    page: number;
    totalPages: number;
  };
  message: string;
}

export const fetchLogs = async (
  page = 1,
  limit = 20,
  actionType = 'User Login',
  performedByRole = 'USER'
): Promise<LogsResponse> => {
  const baseUrl = import.meta.env.VITE_API_URL || '';
  const url = `${baseUrl}/api/logs?page=${page}&limit=${limit}&actionType=${encodeURIComponent(actionType)}&performedByRole=${encodeURIComponent(performedByRole)}`;
  const response = await axios.get<LogsResponse>(url, { withCredentials: true });
  return response.data;
};
