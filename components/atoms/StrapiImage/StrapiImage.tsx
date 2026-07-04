'use client'

/**
 * StrapiImage — Atom Component
 *
 * REQ 6.5  — Merender <Image> Next.js dengan URL absolut dari getStrapiImageUrl
 * REQ 6.6  — Jika image null, render <Image> dengan fallbackSrc sebagai src
 * REQ 6.7  — onError mengganti src ke fallbackSrc secara otomatis
 * REQ 12.4 — onError tidak menyebabkan error visible di UI
 * REQ 14.2 — Selalu merender atribut alt yang tidak kosong
 */

import React, { useState } from 'react'
import Image from 'next/image'
import type { MediaFile } from '../../../types/strapi'
import { getStrapiImageUrl, getStrapiImageAlt } from '../../../lib/strapi-image'
import styles from './StrapiImage.module.css'

export interface StrapiImageProps {
  image: MediaFile | null
  alt: string
  width?: number
  height?: number
  fill?: boolean
  /** @deprecated Next.js 16: use preload instead. Kept for design-doc compatibility. */
  priority?: boolean
  className?: string
  /** Default: '/images/placeholder.jpg' */
  fallbackSrc?: string
  sizes?: string
}

const DEFAULT_FALLBACK = '/images/placeholder.jpg'

/**
 * Wrapper around Next.js <Image> that handles:
 * - Strapi MediaFile URL resolution
 * - Null image fallback
 * - Automatic onError fallback to placeholder
 * - Non-empty alt attribute guarantee
 */
export function StrapiImage({
  image,
  alt = '',
  width,
  height,
  fill = false,
  priority = false,
  className,
  fallbackSrc = DEFAULT_FALLBACK,
  sizes,
}: StrapiImageProps) {
  // REQ 6.5 / 6.6: initial src from Strapi URL or fallback when image is null
  const initialSrc = image !== null ? getStrapiImageUrl(image) : fallbackSrc

  // REQ 6.7 / 12.4: state-driven src so onError can silently swap to fallback
  const [src, setSrc] = useState<string>(initialSrc)

  // REQ 14.2: non-empty alt — prefer explicit prop, fall back to getStrapiImageAlt
  const resolvedAlt: string =
    alt.trim() !== '' ? alt : getStrapiImageAlt(image)

  const classNames = [styles.image, className].filter(Boolean).join(' ')

  // Shared props for both fill and fixed/responsive variants
  const sharedProps = {
    src,
    alt: resolvedAlt,
    className: classNames,
    sizes,
    // REQ 6.7 / 12.4: silently replace src with fallback on load error
    onError: () => setSrc(fallbackSrc),
    // Next.js 16 deprecates `priority`; map to `preload` for forward-compat
    // while keeping the prop name from the design doc.
    preload: priority,
  }

  if (fill) {
    return (
      <div className={styles.fillWrapper}>
        <Image fill {...sharedProps} />
      </div>
    )
  }

  return (
    <Image
      width={width ?? 0}
      height={height ?? 0}
      {...sharedProps}
    />
  )
}

export default StrapiImage