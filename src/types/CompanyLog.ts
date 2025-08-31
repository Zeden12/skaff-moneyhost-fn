export interface CompanyLog {
  id: string;
  actionType: string;
  timestamp: string;
  performedBy: string;
  performedByRole: string;
  target: string;
  targetRole: string;
  message: string;
}
