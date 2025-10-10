/**
 * Transaction-related TypeScript interfaces
 */

export interface TransactionStats {
  totalTransactions: number;
  totalSent: number;
  totalReceived: number;
  completedTransactions: number;
  failedTransactions: number;
}

export interface TransactionHistoryItem {
  _id: string;
  transactionType: string;
  amount: number;
  description?: string;
  status: 'pending' | 'completed' | 'failed';
  senderUserId?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  receiverUserId?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  transactionReference: string; // Changed from 'reference' to match backend
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  direction?: 'sent' | 'received'; // Added direction field from backend
}

export interface TransactionHistoryResponse {
  transactions: TransactionHistoryItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number; // Backend uses 'pages', not 'totalPages'
  };
}

export interface TransferFundsRequest {
  receiverProfileShareId: string;
  amount: number;
  description?: string;
}

export interface UserProfile {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileShareId: string;
}