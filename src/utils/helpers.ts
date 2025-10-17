/**
 * Format a number as currency (USD)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Calculate discounted price
 */
export function calculateDiscountedPrice(price: number, discountPercentage: number): number {
  return price * (1 - discountPercentage / 100);
}

/**
 * Calculate savings amount
 */
export function calculateSavings(originalPrice: number, discountedPrice: number): number {
  return originalPrice - discountedPrice;
}

/**
 * Truncate text to a specified length
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + '...';
}

/**
 * Debounce function for search input
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Generate product URL slug
 */
export function generateProductSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Format rating display
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

/**
 * Get stock status message
 */
export function getStockStatus(stock: number): { message: string; color: 'success' | 'warning' | 'error' } {
  if (stock === 0) {
    return { message: 'Out of Stock', color: 'error' };
  } else if (stock < 5) {
    return { message: `Only ${stock} left`, color: 'warning' };
  } else {
    return { message: 'In Stock', color: 'success' };
  }
}
