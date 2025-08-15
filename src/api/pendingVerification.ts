import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export interface PendingUser {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phoneNumber: string;
  verificationStatus: "pending" | "verified" | "rejected";
  documents: {
    id: string;
    type: string;
    status: "pending" | "approved" | "rejected";
    url: string;
  }[];
  createdAt: string;
}

export async function fetchPendingVerificationUsers(): Promise<PendingUser[]> {
  const res = await axios.get(`${API_URL}/api/user/pending`, { withCredentials: true });
  return res.data.users || [];
}
