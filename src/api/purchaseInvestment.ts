import { api } from "./auth";

export async function purchaseInvestment({ companyId, investmentDuration, investmentAmount }: {
  companyId: string;
  investmentDuration: number;
  investmentAmount: number;
}) {
  return api.post("/api/investments/purchase", {
    companyId,
    investmentDuration,
    investmentAmount,
  });
}
