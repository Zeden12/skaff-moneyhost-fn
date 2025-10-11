/**
 * Application Configuration Constants
 */

// VIP Transfer Configuration
export const VIP_CONFIG = {
  // VIP transfer threshold in RWF (matches backend MAX_TRANSFER)
  TRANSFER_THRESHOLD: 1000000, // 1,000,000 RWF
  
  // VIP transfer messages
  MESSAGES: {
    THRESHOLD_EXCEEDED: "Your transfer amount exceeds the regular limit. Please submit a VIP request for admin approval.",
    REQUEST_SUBMITTED: "VIP transfer request submitted successfully! An admin will review and process your request.",
    APPROVAL_REQUIRED: "This transfer requires admin approval due to the amount.",
  },
} as const;

// Currency Configuration
export const CURRENCY_CONFIG = {
  FORMAT: "RWF",
  LOCALE: "en-RW",
  DECIMALS: 0,
} as const;

// Transaction Limits
export const TRANSACTION_LIMITS = {
  MIN_TRANSFER: 1,
  MAX_REGULAR_TRANSFER: VIP_CONFIG.TRANSFER_THRESHOLD,
  MAX_VIP_TRANSFER: 10000000, // 10M RWF for VIP transfers
} as const;