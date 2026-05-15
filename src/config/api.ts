/**
 * Central API configuration for brand-360 frontend.
 * All API requests should use these constants.
 */

/** Base URL for all API calls (e.g. /api/v1/blogs) */
export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  " https://api.brand360degree.com/api/v1";

/** CDN / media root (for banner images, uploads, etc.) */
export const API_MEDIA =
  process.env.NEXT_PUBLIC_API_MEDIA_URL ?? "https://api.brand360degree.com";
