// components/molecules/ArticleCard/ArticleCard.tsx
import React from 'react'
import Link from 'next/link'
import type { Article } from '../../../types/strapi'
import { StrapiImage } from '../../atoms/StrapiImage/StrapiImage'
import { Badge } from '../../atoms/Badge/Badge'
import { Typography } from '../../atoms/Typography/Typography'
import styles from './ArticleCard.module.css'

export interface ArticleCardProps {
  article: Article
  variant?: 'default' | 'horizontal' | 'featured'
  showAuthor?: boolean    // Default: true
  showCategory?: boolean  // Default: true
  showExcerpt?: boolean   // Default: true
  className?: string
}

/**
 * ArticleCard — Molecule Component
 *
 * REQ 7.1 — title dirender sebagai <Link> ke /articles/{slug}
 * REQ 7.2 — author tidak dirender saat showAuthor={false}
 * REQ 7.3 — category tidak dirender saat showCategory={false}
 * REQ 7.4 — StrapiImage dirender untuk cover; null cover → placeholder via StrapiImage
 */
export function ArticleCard({
  article,
  variant = 'default',
  showAuthor = true,
  showCategory = true,
  showExcerpt = true,
  className,
}: ArticleCardProps) {
  const cardClasses = [
    styles.card,
    styles[variant],
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const formattedDate =
    article.publishedAt !== null && article.publishedAt !== undefined
      ? new Date(article.publishedAt).toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : null

  return (
    <article className={cardClasses}>
      {/* Cover image — REQ 7.4: StrapiImage handles null cover via fallback */}
      <Link href={`/articles/${article.slug}`} className={styles.coverLink} tabIndex={-1} aria-hidden>
        <div className={styles.coverWrapper}>
          <StrapiImage
            image={article.cover}
            alt={article.cover?.alternativeText ?? article.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.coverImage}
          />
        </div>
      </Link>

      <div className={styles.content}>
        {/* Perbaikan REQ 7.3: Cek menggunakan opsional chaining (?.) untuk menghindari undefined error */}
        {showCategory && article.category?.name && (
          <div className={styles.categoryWrapper}>
            <Badge label={article.category.name} color="blue" size="sm" />
          </div>
        )}

        {/* Title as Link — REQ 7.1: <Link> to /articles/{slug} */}
        <Typography variant="h3" as="h2" className={styles.title}>
          <Link href={`/articles/${article.slug}`} className={styles.titleLink}>
            {article.title}
          </Link>
        </Typography>

        {/* Excerpt / description — hidden when showExcerpt={false} */}
        {showExcerpt && article.description !== null && article.description !== undefined && (
          <Typography variant="body-sm" color="muted" className={styles.excerpt}>
            {article.description}
          </Typography>
        )}

        <div className={styles.meta}>
          {/* Perbaikan REQ 7.2: Proteksi author dari undefined */}
          {showAuthor && article.author?.name && (
            <Typography variant="caption" color="muted" as="span" className={styles.author}>
              {article.author.name}
            </Typography>
          )}

          {/* Published date */}
          {formattedDate !== null && (
            <Typography variant="caption" color="muted" as="time" className={styles.date}>
              {formattedDate}
            </Typography>
          )}
        </div>
      </div>
    </article>
  )
}

export default ArticleCard