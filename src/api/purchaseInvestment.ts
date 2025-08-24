import axios from "axios";

export async function purchaseInvestment({ companyId, investmentDuration, investmentAmount }: {
  companyId: string;
  investmentDuration: number;
  investmentAmount: number;
}) {
  return axios.post("/api/investments/purchase", {
    companyId,
    investmentDuration,
    investmentAmount,
  });
}
