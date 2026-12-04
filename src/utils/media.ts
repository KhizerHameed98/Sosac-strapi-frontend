/**
 * Returns a usable image URL for a Strapi media path.
 *
 * - Strapi Cloud (and S3/Cloudinary providers) return absolute URLs such as
 *   "https://<project>.media.strapiapp.com/photo.png" -> used as-is.
 * - A local Strapi returns relative paths such as "/uploads/photo.png"
 *   -> prefixed with the API base URL.
 */
export const mediaUrl = (url?: string | null): string => {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `${import.meta.env.VITE_APP_API_BASE_URL}${url}`;
};
