// Utility functions for the portfolio

/**
 * Creates a URL for a given page name
 * @param {string} pageName - The name of the page
 * @returns {string} - The URL path for the page
 */
export function createPageUrl(pageName) {
  const pageUrls = {
    "Home": "/",
    "Projects": "/projects"
  };
  
  return pageUrls[pageName] || "/";
}

/**
 * Formats a date in a readable format
 * @param {Date} date - The date to format
 * @returns {string} - Formatted date string
 */
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

/**
 * Truncates text to a specified length
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}
