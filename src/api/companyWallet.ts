import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function addFundsToCompany(companyId: string, amount: number) {
  const res = await axios.post(`${API_URL}/wallet/admin/add-funds/company`, { companyId, amount }, { withCredentials: true });
  return res.data;
}

export async function getCompanyWallet(companyId: string) {
  const res = await axios.get(`${API_URL}/wallet/admin/company/${companyId}`, { withCredentials: true });
  return res.data;
}

export async function getCompanyMaturedInvestments(companyId: string) {
  const res = await axios.get(`${API_URL}/wallet/admin/company/${companyId}/matured`, { withCredentials: true });
  return res.data;
}

export async function processCompanyPayouts(companyId: string) {
  const res = await axios.post(`${API_URL}/wallet/admin/company/${companyId}/process-payouts`, {}, { withCredentials: true });
  return res.data;
}
