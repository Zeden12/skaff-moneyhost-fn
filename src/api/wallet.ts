import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export interface WalletOverviewResponse {
  success: boolean;
  data: {
    availableBalance: number;
    totalDeposited: number;
    totalWithdrawn: number;
    totalSavings?: number;
    lastUpdated?: string;
  };
  message: string;
}

/**
 * Fetch wallet overview for authenticated user or company
 */
export async function getWalletOverview(): Promise<WalletOverviewResponse> {
  const res = await axios.get<WalletOverviewResponse>(
    `${API_URL}/api/wallet/my-wallet/overview`,
    { withCredentials: true }
  );
  return res.data;
}
