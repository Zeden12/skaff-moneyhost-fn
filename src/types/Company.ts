export interface Company {
  id: string;
  name: string;
  email: string;
  status: "enabled" | "disabled";
  shares: number;
  balance: number;
  availableShares?: number;
  // Add other fields as needed for consistency
}
