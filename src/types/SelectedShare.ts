export interface SelectedShare {
  id: string;
  company: string;
  available?: number;
  price?: number;
  owned?: number;
  invested?: number;
  plans?: Array<{ duration: string; rate: number; minInvestment?: number; maxInvestment?: number; id?: string; selectedPlanIdx?: number }>;
  selectedPlanIdx?: number;
  selectedPlan?: { duration: string; rate: number };
  description?: string;
  status?: string;
  totalShares?: number;
  soldShares?: number;
  totalInvestmentAmount?: number;
  createdAt?: string;
  updatedAt?: string;
  userAlreadyInvested?: boolean;
  daysRemaining?: number;
  globalPeriodId?: string;
  companyType?: string;
  companyLocation?: string;
  companyId?: { _id?: string; name?: string; type?: string; location?: string } | string;
}
