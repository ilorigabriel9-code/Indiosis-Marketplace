/**
 * Indiosis Currency & Financial Rates Utility
 * Standardizes Nigerian Naira (₦) formatting, rate calculations, and compact notations.
 */

export const USD_TO_NGN_RATE = 1500;

/**
 * Formats a monetary amount in Nigerian Naira (₦).
 * Automatically normalizes legacy/USD figures below 1,000 to standard Naira terms.
 */
export function formatNaira(
  amount?: number | string | null,
  fallback = 'Non-cash / Terms by assay'
): string {
  if (amount === undefined || amount === null || amount === '') return fallback;

  const num = typeof amount === 'string' ? parseFloat(amount.replace(/[^0-9.-]+/g, '')) : amount;
  if (isNaN(num)) return fallback;

  // Normalize legacy USD inputs (< 1000) to current Naira commercial rates
  const normalized = num > 0 && num < 1000 ? Math.round(num * USD_TO_NGN_RATE) : Math.round(num);
  return `₦${normalized.toLocaleString('en-NG')}`;
}

/**
 * Formats large economic values in compact Naira notation (e.g., ₦45.2M, ₦310k).
 */
export function formatNairaCompact(amount: number): string {
  if (isNaN(amount) || amount === 0) return '₦0';

  // Normalize if value is in USD scale
  const normalized = amount < 500000 && amount > 0 ? amount * USD_TO_NGN_RATE : amount;

  if (normalized >= 1_000_000_000) {
    return `₦${(normalized / 1_000_000_000).toFixed(2)}B`;
  }
  if (normalized >= 1_000_000) {
    return `₦${(normalized / 1_000_000).toFixed(1)}M`;
  }
  if (normalized >= 1_000) {
    return `₦${(normalized / 1_000).toFixed(0)}k`;
  }
  return `₦${normalized.toLocaleString('en-NG')}`;
}
