export type Plan = {
  duration: string;
  rate: number;
};

export type Share = {
  id: string;
  name: string;
  pricePerShare: number;
  interestRate: number;
  totalShares: number;
  availableShares: number;
  investors: number;
  createdAt: string;
};
