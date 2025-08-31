export interface ApiUser {
  _id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  balance?: number;
  isBanned?: boolean;
  isVerified?: boolean;
  sellRequests?: any;
  soldShares?: any;
  phone?: string;
}
