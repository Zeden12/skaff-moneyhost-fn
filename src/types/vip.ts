/**
 * VIP Transfer Related TypeScript Interfaces
 */

import { VIP_CONFIG } from "../config/app.config";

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

export interface VipApprovalData {
  adminNotes?: string;
}

export interface VipRejectionData {
  adminNotes: string;
}

// VIP Transfer Constants
export const VIP_TRANSFER_THRESHOLD = VIP_CONFIG.TRANSFER_THRESHOLD;

// VIP Status Types
export type VipRequestStatus = 'pending' | 'approved' | 'rejected';

// VIP Error Types
export interface VipRequiredError {
  code: 'VIP_REQUIRED';
  message: string;
}