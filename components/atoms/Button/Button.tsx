import React from 'react'
import styles from './Button.module.css'

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  children: React.ReactNode
  className?: string
  'aria-label'?: string
}

/**
 * Button atom component.
 *
 * REQ 6.1 — renders a <button> with visual variants: primary, secondary, ghost, danger
 * REQ 6.2 — when disabled={true}, onClick is NOT called
 * REQ 6.3 — when loading={true}, shows a loading indicator and behaves like disabled
 * REQ 14.1 — supports aria-label for icon-only buttons
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  children,
  className,
  'aria-label': ariaLabel,
}: ButtonProps) {
  // When disabled OR loading, we must not call onClick (REQ 6.2, REQ 6.3)
  const isInert = disabled || loading

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (isInert) return
    onClick?.(event)
  }

  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    isInert ? styles.disabled : '',
    loading ? styles.loading : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      aria-disabled={isInert || undefined}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {loading && (
        <span className={styles.spinner} aria-hidden="true" />
      )}
      <span className={loading ? styles.childrenHidden : undefined}>
        {children}
      </span>
    </button>
  )
}

export default Button
