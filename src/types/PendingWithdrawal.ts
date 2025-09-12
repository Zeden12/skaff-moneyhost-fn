export interface PendingWithdrawal {
  _id: string;
  amount: number;
  status: string;
  userId?: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
  companyId?: {
    name?: string;
    email?: string;
  };
  createdAt?: string;
  updatedAt?: string;
  agentName?: string;
  agentEmail?: string;
  agentBranch?: string;
}
