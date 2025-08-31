export interface VipSummary {
  investmentTotal: number;
  interestEarned: number;
  plan: string;
  nextPayout: string;
}

export interface VipLog {
  type: string;
  desc: string;
  date: string;
}
