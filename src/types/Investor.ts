import type { Investment } from "./Investment";

export type Investor = {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalShares: number;
  totalInvestments: number;
  joinDate: string;
  investments: Investment[];
};
