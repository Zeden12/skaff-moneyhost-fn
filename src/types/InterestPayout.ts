export interface InterestPayoutInvestor {
  id: string;
  name: string;
  amountInvested: number;
  interestRate: number;
  interestPaid: number;
  wallet: string;
  dateCredited: string;
  status: "success" | "pending" | "failed";
}

export interface InterestPayoutCycle {
  id: string;
  period: string;
  shareName: string;
  investorsCount: number;
  totalPaid: number;
  payoutDate: string;
  status: "Completed" | "Pending" | "Processing" | "Scheduled" | "Failed";
  investors: InterestPayoutInvestor[];
}
