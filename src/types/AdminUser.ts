export type AdminUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  balance: number;
  status: "disabled" | "pending" | "approved";
  sellRequests?: any;
  soldShares?: any;
  phone?: string;
};
