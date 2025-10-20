import { api } from "./auth";

export async function addFundsToCompany(companyId: string, amount: number) {
  const res = await api.post(`/wallet/admin/add-funds/company`, { companyId, amount });
  return res.data;
}

export async function getCompanyWallet(companyId: string) {
  const res = await api.get(`/wallet/admin/company/${companyId}`);
  return res.data;
}

export async function getCompanyWalletTransactions(
  companyId: string, 
  type?: 'deposit' | 'withdraw' | 'save',
  page: number = 1,
  limit: number = 10
) {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  
  if (type) {
    params.append('type', type);
  }

  const res = await api.get(`/api/wallet/admin/company/${companyId}/transactions?${params}`);
  return res.data;
}

export async function getMyCompanyWalletTransactions(
  type?: 'deposit' | 'withdraw' | 'save',
  page: number = 1,
  limit: number = 10
) {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  
  if (type) {
    params.append('type', type);
  }

  const res = await api.get(`/api/wallet/my-company/transactions?${params}`);
  return res.data;
}

export async function getCompanyMaturedInvestments(companyId: string) {
  const res = await api.get(`/wallet/admin/company/${companyId}/matured`);
  return res.data;
}

export async function processCompanyPayouts(companyId: string) {
  const res = await api.post(`/wallet/admin/company/${companyId}/process-payouts`, {});
  return res.data;
}
