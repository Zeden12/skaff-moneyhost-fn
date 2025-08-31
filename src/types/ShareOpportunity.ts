import { InvestmentPlan } from "./InvestmentPlan";

export interface ShareOpportunity {
  id: string;
  company: string;
  available: number;
  price: number;
  title: string;
  description: string;
  plans: InvestmentPlan[];
  status: string;
  totalShares: number;
  soldShares: number;
  totalInvestmentAmount: number;
  createdAt: string;
  updatedAt: string;
  userAlreadyInvested: boolean;
  daysRemaining: number;
  globalPeriodId: string;
  companyType?: string;
  companyLocation?: string;
  companyId?: { _id?: string; name?: string; type?: string; location?: string } | string;
  selectedPlanIdx?: number;
}
