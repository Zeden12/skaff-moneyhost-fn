  export interface FullUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  role: string;
  isVerified: boolean;
  isEmailVerified: boolean;
  isBanned: boolean;
  createdAt: string;
  updatedAt: string;
  profileShareId: string;
  wallet: string;
  emailVerificationToken?: string;
  emailVerificationTokenExpires?: string;
  __v?: number;
  status?: "pending" | "approved" | "disabled";
  balance?: number;
}
export interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  balance?: number;
}
