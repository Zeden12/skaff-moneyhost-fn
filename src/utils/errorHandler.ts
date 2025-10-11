import { toast } from 'sonner';

interface ApiError {
  response?: {
    data?: {
      message?: string;
      error?: string;
    };
    status?: number;
  };
  message?: string;
}

/**
 * Maps API error codes/messages to user-friendly messages
 */
const errorMessages: Record<string, string> = {
  // Authentication errors
  'Invalid credentials': 'The email or password you entered is incorrect. Please try again.',
  'User with this email already exists': 'An account with this email already exists. Please try logging in instead.',
  'Your account has been suspended': 'Your account has been suspended. Please contact support for assistance.',
  'Your account is not verified': 'Your account is not verified. Please verify your account before logging in.',
  'Please verify your email before logging in.': 'Please check your email and verify your account before logging in.',
  'Session expired': 'Your session has expired. Please log in again.',
  'Not authorized to access this route': 'You are not authorized to access this resource. Please log in again.',
  'TOKEN_EXPIRED': 'Your session has expired. Please log in again.',
  
  // Validation errors
  'Validation failed': 'Please check your input and try again.',
  'Please fill in all required fields': 'Please fill in all required fields.',
  'Please enter a valid email address': 'Please enter a valid email address.',
  'Password must be at least 8 characters': 'Password must be at least 8 characters long.',
  
  // OTP errors
  'Invalid OTP': 'The verification code you entered is incorrect. Please try again.',
  'OTP expired': 'The verification code has expired. Please request a new one.',
  'Invalid or expired OTP': 'The verification code is incorrect or has expired. Please try again.',
  'OTP verification failed': 'Verification failed. Please check your code and try again.',
  
  // Wallet/Transaction errors
  'Insufficient balance': 'You do not have sufficient balance for this transaction.',
  'Minimum withdrawal amount is 1000': 'The minimum withdrawal amount is 1,000 RWF.',
  'Agent not found': 'The selected agent could not be found. Please select another agent.',
  'Transaction not found': 'The requested transaction could not be found.',
  'Receiver not found with provided profile link': 'The receiver profile ID you entered was not found. Please check the ID and try again.',
  'Receiver not found for provided profileShareId': 'The receiver profile ID you entered was not found. Please check the ID and try again.',
  
  // VIP-specific errors
  'Insufficient balance for VIP request': 'You don\'t have enough money in your wallet for this VIP transfer request.',
  'VIP request already exists': 'You already have a pending VIP request for this transfer. Please wait for admin approval.',
  'Invalid VIP amount': 'The VIP transfer amount must be at least 1,000,000 RWF.',
  'VIP request limit exceeded': 'You have reached the maximum number of VIP requests. Please wait for existing requests to be processed.',
  
  // Savings-specific errors
  'Insufficient savings balance': 'You do not have sufficient balance in your savings account for this withdrawal.',
  'Minimum deposit amount is 1000': 'The minimum deposit amount is 1,000 RWF.',
  'Minimum withdrawal amount is 5000': 'The minimum withdrawal amount is 5,000 RWF.',
  'Withdrawal request already pending': 'You already have a pending withdrawal request. Please wait for it to be processed.',
  'Cannot withdraw more than savings balance': 'You cannot withdraw more than your current savings balance.',
  'Savings account not found': 'Your savings account could not be found. Please contact support.',
  'Withdrawal reason required': 'Please provide a reason for your withdrawal request.',
  'Invalid withdrawal amount': 'Please enter a valid withdrawal amount.',
  'Savings deposit failed': 'Failed to deposit to savings. Please try again.',
  'Withdrawal request failed': 'Failed to submit withdrawal request. Please try again.',
  
  // Network/Server errors
  'Network Error': 'Unable to connect to the server. Please check your internet connection and try again.',
  'Server Error': 'Something went wrong on our end. Please try again later.',
  'Internal Server Error': 'Something went wrong on our end. Please try again later.',
  
  // Generic HTTP status codes
  '400': 'Invalid request. Please check your input and try again.',
  '401': 'You are not authorized. Please log in again.',
  '403': 'You do not have permission to perform this action.',
  '404': 'The requested resource was not found.',
  '422': 'Please check your input and try again.',
  '429': 'Too many requests. Please wait a moment and try again.',
  '500': 'Something went wrong on our end. Please try again later.',
  '502': 'Service temporarily unavailable. Please try again later.',
  '503': 'Service temporarily unavailable. Please try again later.',
  
  // Axios default error messages
  'Request failed with status code 401': 'You are not authorized. Please log in again.',
  'Request failed with status code 403': 'You do not have permission to perform this action.',
  'Request failed with status code 404': 'The requested resource was not found.',
  'Request failed with status code 500': 'Something went wrong on our end. Please try again later.',
};

/**
 * Gets a user-friendly error message from an API error
 */
export function getErrorMessage(error: ApiError | string): string {
  if (typeof error === 'string') {
    return errorMessages[error] || error;
  }

  // First priority: Try to get specific message from response data
  const apiMessage = error.response?.data?.message || error.response?.data?.error;
  if (apiMessage && errorMessages[apiMessage]) {
    return errorMessages[apiMessage];
  }

  // Second priority: Handle axios errors with message property
  if (error.message && errorMessages[error.message]) {
    return errorMessages[error.message];
  }

  // Third priority: Handle HTTP status codes
  const status = error.response?.status?.toString();
  if (status && errorMessages[status]) {
    return errorMessages[status];
  }

  // Return original message or fallback
  return apiMessage || error.message || 'Something went wrong. Please try again.';
}

/**
 * Shows an error toast with a user-friendly message
 */
export function showErrorToast(error: ApiError | string): void {
  const message = getErrorMessage(error);
  toast.error(message);
}

/**
 * Shows a success toast
 */
export function showSuccessToast(message: string): void {
  toast.success(message);
}

/**
 * Shows a warning toast
 */
export function showWarningToast(message: string): void {
  toast.warning(message);
}

/**
 * Shows an info toast
 */
export function showInfoToast(message: string): void {
  toast.info(message);
}