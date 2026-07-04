import React from 'react'
import styles from './Badge.module.css'

export interface BadgeProps {
  label: string
  color?: 'gray' | 'blue' | 'green' | 'red' | 'yellow' | 'purple'
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Badge atom component.
 *
 * REQ 6.4 — merender label teks dengan warna background sesuai prop `color` yang diberikan.
 */
export function Badge({
  label,
  color = 'gray',
  size = 'md',
  className,
}: BadgeProps) {
  const classNames = [
    styles.badge,
    styles[color],
    styles[size],
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classNames}>
      {label}
    </span>
  )
}

export default Badge
