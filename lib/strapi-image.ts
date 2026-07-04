import type { MediaFile } from '../types/strapi'

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL?.replace(/\/+$/, '') ?? ''

/**
 * Returns an absolute URL for a Strapi MediaFile.
 *
 * - If `image` is null, returns the placeholder path.
 * - If `format` is provided and that format exists on `image.formats`,
 *   uses that format's URL; otherwise falls back to `image.url`.
 * - Ensures no double slashes in the path portion of the URL.
 */
export function getStrapiImageUrl(
  image: MediaFile | null | undefined,
  format?: keyof MediaFile['formats'],
): string {
  if (!image) return '/images/placeholder.png';
  
  if (image === null) {
    return '/images/placeholder.png'
  }

  // Resolve which relative path to use.
  let relativePath: string = image.url

  if (format !== undefined) {
    const fmt = image.formats[format]
    if (fmt !== undefined) {
      relativePath = fmt.url
    }
  }

  // Strip leading slash from relativePath so we can join cleanly.
  // STRAPI_URL already has its trailing slash removed.
  const path = relativePath.startsWith('/')
    ? relativePath
    : `/${relativePath}`

  return `${STRAPI_URL}${path}`
}

/**
 * Returns a non-empty alt text string for a Strapi MediaFile.
 *
 * Priority: alternativeText → name → 'Image'
 */
export function getStrapiImageAlt(image: MediaFile | null | undefined): string {
  // Use !image to catch both null and undefined
  if (!image) {
    return 'Image';
  }

  // Safely return the alt text
  return image.alternativeText ?? image.name ?? 'Image';
}
