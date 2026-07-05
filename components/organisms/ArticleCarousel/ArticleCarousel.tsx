'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import type { Article } from '@/types/strapi'
import { ArticleCard } from '@/components/molecules/ArticleCard/ArticleCard'
import styles from './ArticleCarousel.module.css'

interface ArticleCarouselProps {
  articles: Article[]
  title?: string
  subtitle?: string
  itemsPerSlide?: number
  autoplay?: boolean
  autoplayDelay?: number
  showDots?: boolean
  showArrows?: boolean
  className?: string
}

/**
 * Article Carousel Component
 * Menampilkan articles dalam carousel dengan navigation
 */
export function ArticleCarousel({
  articles,
  title = 'Featured Articles',
  subtitle,
  itemsPerSlide = 3,
  autoplay = false,
  autoplayDelay = 5000,
  showDots = true,
  showArrows = true,
  className = '',
}: ArticleCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const totalSlides = Math.ceil(articles.length / itemsPerSlide)

  const handlePrevious = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1))
    setTimeout(() => setIsTransitioning(false), 300)
  }

  const handleNext = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1))
    setTimeout(() => setIsTransitioning(false), 300)
  }

  const handleDotClick = (index: number) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide(index)
    setTimeout(() => setIsTransitioning(false), 300)
  }

  React.useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      handleNext()
    }, autoplayDelay)

    return () => clearInterval(interval)
  }, [autoplay, autoplayDelay, currentSlide, totalSlides])

  const visibleArticles = articles.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide
  )

  return (
    <section className={`${styles.carouselSection} ${className}`}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {showArrows && (
          <div className={styles.arrowControls}>
            <button
              className={styles.arrowButton}
              onClick={handlePrevious}
              aria-label="Previous articles"
              disabled={isTransitioning}
            >
              ←
            </button>
            <button
              className={styles.arrowButton}
              onClick={handleNext}
              aria-label="Next articles"
              disabled={isTransitioning}
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Carousel Container */}
      <div className={styles.carouselContainer}>
        <div
          ref={carouselRef}
          className={styles.carouselTrack}
          style={{
            transform: `translateX(-${currentSlide * 100}%)`,
            transition: isTransitioning ? 'transform 0.3s ease-out' : 'none',
          }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => (
            <div key={slideIndex} className={styles.slide}>
              <div className={styles.slideContent}>
                {articles
                  .slice(
                    slideIndex * itemsPerSlide,
                    (slideIndex + 1) * itemsPerSlide
                  )
                  .map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      showAuthor={false}
                    />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      {showDots && (
        <div className={styles.dots}>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${
                index === currentSlide ? styles.active : ''
              }`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to slide ${index + 1}`}
              disabled={isTransitioning}
            />
          ))}
        </div>
      )}
    </section>
  )
}
