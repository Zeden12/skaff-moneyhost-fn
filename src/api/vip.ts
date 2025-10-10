import { api, ApiResponse } from "./auth";

/**
 * VIP Transfer API Service
 * Handles VIP request creation, management, and admin operations
 */

export interface VipRequest {
  _id: string;
  userId: string;
  toUserId: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  amount: number;
  note?: string;
  status: 'pending' | 'approved' | 'rejected';
  adminId?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VipRequestInput {
  receiverProfileShareId: string;
  amount: number;
  note?: string;
}

export interface VipRequestsResponse {
  vipRequests: VipRequest[];
}

/**
 * Create a new VIP transfer request (User)
 * Requires OTP verification
 */
export async function createVipRequest(data: VipRequestInput): Promise<ApiResponse<VipRequest>> {
  const res = await api.post<ApiResponse<VipRequest>>("/api/transaction/vip-requests", data);
  return res.data;
}

/**
 * Get current user's VIP requests
 */
export async function getUserVipRequests(): Promise<ApiResponse<VipRequestsResponse>> {
  const res = await api.get<ApiResponse<VipRequestsResponse>>("/api/transaction/vip-requests/my-requests");
  return res.data;
}

/**
 * Get pending VIP requests (Admin only)
 */
export async function getPendingVipRequests(): Promise<ApiResponse<VipRequestsResponse>> {
  const res = await api.get<ApiResponse<VipRequestsResponse>>("/api/transaction/vip-requests/pending");
  return res.data;
}

/**
 * Approve VIP request (Admin only)
 * Requires OTP verification
 */
export async function approveVipRequest(
  requestId: string, 
  adminNotes?: string
): Promise<ApiResponse<VipRequest>> {
  const res = await api.post<ApiResponse<VipRequest>>(
    `/api/transaction/vip-requests/${requestId}/approve`,
    { adminNotes }
  );
  return res.data;
}

/**
 * Reject VIP request (Admin only)
 * Requires OTP verification
 */
export async function rejectVipRequest(
  requestId: string, 
  adminNotes: string
): Promise<ApiResponse<VipRequest>> {
  const res = await api.post<ApiResponse<VipRequest>>(
    `/api/transaction/vip-requests/${requestId}/reject`,
    { adminNotes }
  );
  return res.data;
}

/**
 * Get VIP request by ID (Admin only)
 */
export async function getVipRequestById(requestId: string): Promise<ApiResponse<VipRequest>> {
  const res = await api.get<ApiResponse<VipRequest>>(`/api/transaction/vip-requests/${requestId}`);
  return res.data;
}