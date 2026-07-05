'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import type { Article } from '@/types/strapi'
import { ArticleCard } from '@/components/molecules/ArticleCard/ArticleCard'
import styles from './RelatedArticles.module.css'

interface RelatedArticlesProps {
  currentArticle: Article
  allArticles: Article[]
  maxItems?: number
  className?: string
}

/**
 * Related Articles Component
 * Menampilkan artikel-artikel terkait berdasarkan kategori
 */
export function RelatedArticles({
  currentArticle,
  allArticles,
  maxItems = 3,
  className = '',
}: RelatedArticlesProps) {
  const relatedArticles = useMemo(() => {
    if (!currentArticle.category) {
      return allArticles
        .filter((a) => a.id !== currentArticle.id)
        .slice(0, maxItems)
    }

    // Filter berdasarkan kategori yang sama
    const sameCategory = allArticles
      .filter(
        (a) =>
          a.id !== currentArticle.id &&
          a.category?.id === currentArticle.category?.id
      )
      .slice(0, maxItems)

    // Jika kurang dari maxItems, tambah dari kategori lain
    if (sameCategory.length < maxItems) {
      const remaining = allArticles
        .filter(
          (a) =>
            a.id !== currentArticle.id &&
            !sameCategory.some((sa) => sa.id === a.id)
        )
        .slice(0, maxItems - sameCategory.length)
      return [...sameCategory, ...remaining]
    }

    return sameCategory
  }, [currentArticle, allArticles, maxItems])

  if (relatedArticles.length === 0) {
    return null
  }

  return (
    <section className={`${styles.relatedSection} ${className}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>Related Articles</h2>
        <Link href="/articles" className={styles.viewAll}>
          View All →
        </Link>
      </div>

      <div className={styles.grid}>
        {relatedArticles.map((article) => (
          <article key={article.id} className={styles.articleWrapper}>
            <ArticleCard article={article} variant="featured" />
          </article>
        ))}
      </div>
    </section>
  )
}
