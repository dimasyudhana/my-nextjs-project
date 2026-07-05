'use client'

import React from 'react'
import Link from 'next/link'
import type { Article } from '@/types/strapi'
import { StrapiImage } from '@/components/atoms/StrapiImage/StrapiImage'
import { useParallax } from '@/hooks/useParallax'
import styles from './EnhancedHeroSection.module.css'

interface EnhancedHeroSectionProps {
  article: Article
  showParallax?: boolean
  ctaText?: string
  ctaUrl?: string
  subtitle?: string
  className?: string
}

/**
 * Enhanced Hero Section dengan:
 * - Parallax scrolling effect
 * - Eye-catching CTA buttons
 * - Background image
 * - Gradient overlay
 */
export function EnhancedHeroSection({
  article,
  showParallax = true,
  ctaText = 'Read Article',
  ctaUrl,
  subtitle,
  className = '',
}: EnhancedHeroSectionProps) {
  const parallaxRef = useParallax({ offset: 0.5, speed: 0.8 })
  const finalCtaUrl = ctaUrl || `/articles/${article.slug}`

  return (
    <section className={`${styles.heroSection} ${className}`}>
      {/* Background Image dengan Parallax */}
      {article.cover && (
        <div className={styles.backgroundWrapper}>
          <div
            ref={showParallax ? (parallaxRef as React.RefObject<HTMLDivElement> | undefined) : undefined}
            className={styles.parallaxLayer}
          >
            <StrapiImage
              image={article.cover}
              alt={article.title}
              fill
              priority
              className={styles.backgroundImage}
            />
          </div>
          <div className={styles.overlay} />
        </div>
      )}

      {/* Content */}
      <div className={styles.content}>
        {/* Badge */}
        {article.category && (
          <div className={styles.badge}>
            {article.category.name}
          </div>
        )}

        {/* Title */}
        <h1 className={styles.title}>{article.title}</h1>

        {/* Subtitle/Description */}
        {(subtitle || article.description) && (
          <p className={styles.subtitle}>
            {subtitle || article.description}
          </p>
        )}

        {/* Meta Info */}
        <div className={styles.meta}>
          {article.author && (
            <span className={styles.author}>By {article.author.name}</span>
          )}
          {article.publishedAt && (
            <span className={styles.date}>
              {new Date(article.publishedAt).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          )}
        </div>

        {/* CTA Button */}
        <Link href={finalCtaUrl} className={styles.ctaButton}>
          <span className={styles.ctaText}>{ctaText}</span>
          <span className={styles.ctaArrow}>→</span>
        </Link>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot} />
        <span className={styles.scrollText}>Scroll to explore</span>
      </div>
    </section>
  )
}
