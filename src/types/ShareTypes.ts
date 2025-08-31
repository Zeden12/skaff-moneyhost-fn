export type TableShare = {
  id: string;
  company: string;
  availableShares: number;
  totalShares: number;
  costPerShare: number;
  plans: { duration: string; rate: number }[];
  sellingPrice?: number;
  status: "enabled" | "disabled";
  interestRate: number;
};

export type ModalShare = {
  id: string;
  company: string;
  name: string;
  value: number;
  status: "enabled" | "disabled";
  transactions: number;
};
