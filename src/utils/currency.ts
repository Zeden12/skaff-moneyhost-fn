import { CURRENCY_CONFIG } from "../config/app.config";

/**
 * Centralized currency formatting utilities for RWF (Rwandan Franc)
 * Ensures consistent currency display across the entire application
 */

/**
 * Formats a number as RWF currency with proper locale
 * @param amount - The amount to format
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat(CURRENCY_CONFIG.LOCALE, {
    style: 'currency',
    currency: CURRENCY_CONFIG.FORMAT,
    minimumFractionDigits: CURRENCY_CONFIG.DECIMALS,
    maximumFractionDigits: CURRENCY_CONFIG.DECIMALS,
  }).format(amount);
};

/**
 * Formats a number as RWF currency without currency symbol (simple format)
 * @param amount - The amount to format  
 * @returns Formatted number string with RWF suffix
 */
export const formatCurrencySimple = (amount: number): string => {
  return new Intl.NumberFormat(CURRENCY_CONFIG.LOCALE, {
    minimumFractionDigits: CURRENCY_CONFIG.DECIMALS,
    maximumFractionDigits: CURRENCY_CONFIG.DECIMALS,
  }).format(amount) + ` ${CURRENCY_CONFIG.FORMAT}`;
};

/**
 * Formats large numbers with compact notation (K, M, B)
 * @param amount - The amount to format
 * @returns Formatted compact currency string
 */
export const formatCurrencyCompact = (amount: number): string => {
  return new Intl.NumberFormat(CURRENCY_CONFIG.LOCALE, {
    style: 'currency',
    currency: CURRENCY_CONFIG.FORMAT,
    notation: 'compact',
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