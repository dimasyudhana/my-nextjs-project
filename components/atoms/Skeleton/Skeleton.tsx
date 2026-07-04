import React from 'react'
import styles from './Skeleton.module.css'

export interface SkeletonProps {
  variant?: 'text' | 'rectangular' | 'circular'
  width?: number | string
  height?: number | string
  lines?: number
  className?: string
  animate?: boolean
}

/**
 * Skeleton atom component.
 *
 * REQ 6.10 — merender elemen placeholder dengan CSS animation pulse secara default
 *             ketika `animate` bernilai `true` (nilai default).
 */
export function Skeleton({
  variant = 'text',
  width,
  height,
  lines,
  className,
  animate = true,
}: SkeletonProps) {
  // Resolve inline styles — width/height are dynamic and can't live in CSS
  function resolveSize(value: number | string | undefined): string | undefined {
    if (value === undefined) return undefined
    return typeof value === 'number' ? `${value}px` : value
  }

  const resolvedWidth = resolveSize(width)
  const resolvedHeight = resolveSize(height)

  // For circular variant, force equal dimensions so it stays a circle
  const circularSize =
    variant === 'circular'
      ? resolvedWidth ?? resolvedHeight ?? '2.5rem'
      : undefined

  const inlineStyle: React.CSSProperties =
    variant === 'circular'
      ? { width: circularSize, height: circularSize }
      : { width: resolvedWidth, height: resolvedHeight }

  // Multi-line text variant
  if (variant === 'text' && lines !== undefined && lines > 1) {
    return (
      <span aria-hidden="true" className={className}>
        {Array.from({ length: lines }).map((_, index) => {
          const isLast = index === lines - 1
          const lineClassNames = [
            styles.line,
            animate ? styles.animate : '',
            isLast ? styles.lastLine : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <span
              key={index}
              className={lineClassNames}
              style={isLast ? undefined : { width: resolvedWidth }}
            />
          )
        })}
      </span>
    )
  }

  // Single element (text, rectangular, or circular)
  const classNames = [
    styles.skeleton,
    styles[variant],
    animate ? styles.animate : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      aria-hidden="true"
      className={classNames}
      style={inlineStyle}
    />
  )
}

export default Skeleton
