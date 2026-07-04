import React from 'react'
import Link from 'next/link'
import type { Category } from '../../../types/strapi'
import { Badge } from '../../atoms/Badge/Badge'
import styles from './CategoryBadge.module.css'

export interface CategoryBadgeProps {
  category: Category
  size?: 'sm' | 'md'
  asLink?: boolean        // Bungkus dengan <Link> ke /category/[slug]
  className?: string
}

/**
 * CategoryBadge — Molecule Component
 *
 * REQ 7.6 — merender nama kategori menggunakan Badge atom.
 * REQ 7.6 — saat asLink={true}, membungkus konten dengan <Link> ke /category/{category.slug}.
 */
export function CategoryBadge({
  category,
  size = 'md',
  asLink = false,
  className,
}: CategoryBadgeProps) {
  const badge = (
    <Badge
      label={category.name}
      color="blue"
      size={size}
      className={className}
    />
  )

  if (asLink) {
    return (
      <Link
        href={`/category/${category.slug}`}
        className={styles.link}
        aria-label={`Lihat artikel dalam kategori ${category.name}`}
      >
        {badge}
      </Link>
    )
  }

  return badge
}

export default CategoryBadge
