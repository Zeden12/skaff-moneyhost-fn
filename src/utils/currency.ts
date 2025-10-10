/**
 * Centralized currency formatting utilities for the application
 * All currency should be displayed as RWF (Rwandan Franc)
 */

/**
 * Format amount as RWF currency with proper locale
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format amount as simple RWF string without currency symbol
 */
export const formatCurrencySimple = (amount: number): string => {
  return `RWF ${amount.toLocaleString()}`;
};

/**
 * Format amount with compact notation (e.g., 1.2K, 1.5M)
 */
export const formatCurrencyCompact = (amount: number): string => {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    notation: "compact",
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(amount);
};

/**
 * Parse currency string to number (removes RWF prefix and commas)
 */
export const parseCurrency = (currencyString: string): number => {
  const cleaned = currencyString.replace(/[RWF\s,]/g, '');
  return parseFloat(cleaned) || 0;
};

/**
 * Legacy support - alias for formatCurrency
 * @deprecated Use formatCurrency instead
 */
export const formatRWF = formatCurrency;