export type AdminCompany = {
  id: string;
  name: string;
  email: string;
  status: "enabled" | "disabled";
  shares: number;
  availableShares: number;
  balance: number;
  moneyEarnedFromShares: number;
  savings: number;
  expenses: number;
  depositedMoney: number;
  type?: string;
  location?: string;
  createdAt?: string;
  updatedAt?: string;
};
