import React from 'react'
import type { Author } from '../../../types/strapi'
import { StrapiImage } from '../../atoms/StrapiImage/StrapiImage'
import { Typography } from '../../atoms/Typography/Typography'
import styles from './AuthorBio.module.css'

export interface AuthorBioProps {
  author: Author
  /** Show author avatar via StrapiImage. Default: true */
  showAvatar?: boolean
  /** Show author email. Default: false */
  showEmail?: boolean
  /** Controls avatar dimensions and text sizing. Default: 'md' */
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/** Avatar pixel dimensions per size variant */
const AVATAR_SIZE: Record<NonNullable<AuthorBioProps['size']>, number> = {
  sm: 32,
  md: 48,
  lg: 64,
}

/**
 * AuthorBio — Molecule Component
 *
 * REQ 7.5 — Merender nama author; saat showAvatar={true} (default),
 *            juga merender avatar via komponen StrapiImage.
 *            StrapiImage menangani fallback ke placeholder secara otomatis
 *            ketika author.avatar === null.
 */
export function AuthorBio({
  author,
  showAvatar = true,
  showEmail = false,
  size = 'md',
  className,
}: AuthorBioProps) {
  const avatarDimension = AVATAR_SIZE[size]

  const rootClasses = [styles.root, styles[size], className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={rootClasses}>
      {/* REQ 7.5: render avatar via StrapiImage when showAvatar is true.
          image=null is handled by StrapiImage → renders placeholder. */}
      {showAvatar && (
        <div className={styles.avatarWrapper}>
          <StrapiImage
            image={author.avatar}
            alt={author.name}
            width={avatarDimension}
            height={avatarDimension}
            className={styles.avatar}
          />
        </div>
      )}

      <div className={styles.info}>
        {/* REQ 7.5: always render author name */}
        <Typography variant="body" as="span" className={styles.name}>
          {author.name}
        </Typography>

        {/* Render email only when showEmail={true} */}
        {showEmail && (
          <a
            href={`mailto:${author.email}`}
            className={styles.email}
          >
            {author.email}
          </a>
        )}
      </div>
    </div>
  )
}

export default AuthorBio
