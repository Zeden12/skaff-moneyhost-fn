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
  const payload = res.data;
  // API may return data in different shapes: array directly, { users: [...] }, or { data: [...] }
  // Determine raw list of pending users
  let rawList: any[] = [];
  if (Array.isArray(payload)) {
    rawList = payload;
  } else if (Array.isArray((payload as any).users)) {
    rawList = (payload as any).users;
  } else if (Array.isArray((payload as any).data)) {
    rawList = (payload as any).data;
  }
  // Map raw API objects to PendingUser shape
  const mapped: PendingUser[] = rawList.map((u: any) => ({
    id: u._id ?? u.id,
    name: u.firstName && u.lastName ? `${u.firstName} ${u.lastName}` : u.name,
    avatar:
      u.avatar ??
      (u.firstName && u.lastName
        ? `${u.firstName.charAt(0)}${u.lastName.charAt(0)}`
        : ""),
    email: u.email,
    phoneNumber: u.phone ?? u.phoneNumber ?? "",
    verificationStatus:
      u.isVerified === true ? "verified" : u.verificationStatus ?? "pending",
    documents: Array.isArray(u.documents) ? u.documents : [],
    createdAt: u.createdAt ?? u.created_at ?? new Date().toISOString(),
  }));
  return mapped;
}
