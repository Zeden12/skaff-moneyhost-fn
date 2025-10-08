export interface Agent {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string;
  role: string;
  isVerified: boolean;
  isEmailVerified: boolean;
  isBanned: boolean;
  createdAt: string;
  updatedAt: string;
  profileShareId?: string;
  wallet?: string;
  agentStatus?: 'invited' | 'registered' | 'unknown';
  branchName?: string;
  location?: string;
  agentPhone?: string;
  // Computed fields added by frontend
  id?: string; // frontend id
  name?: string; // computed full name
  status?: "enabled" | "disabled"; // computed status
  balance?: number; // might be added later
  [key: string]: unknown;
}

export interface AgentTransactionStats {
  totalDepositsProcessed: number;
  totalWithdrawalsProcessed: number;
  depositsApproved: number;
  withdrawalsApproved: number;
}