export type WithdrawalStatus = "Pending" | "Completed" | "Rejected";

export interface Withdrawal {
  id: string;
  date: string;
  amount: number;
  status: WithdrawalStatus;
  agent: string;
}
