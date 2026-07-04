import React from 'react'
import styles from './Typography.module.css'

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'overline'

export type TypographyColor = 'default' | 'muted' | 'primary' | 'danger'

export interface TypographyProps {
  variant: TypographyVariant
  as?: keyof React.JSX.IntrinsicElements
  color?: TypographyColor
  className?: string
  children: React.ReactNode
}

/** Maps each variant to its default HTML tag (REQ 6.8) */
const variantTagMap: Record<TypographyVariant, keyof React.JSX.IntrinsicElements> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
  overline: 'span',
}

/**
 * Typography atom component.
 *
 * REQ 6.8 — renders the appropriate HTML element based on `variant` prop.
 * REQ 6.9 — `as` prop overrides the default tag derived from `variant`.
 */
export function Typography({
  variant,
  as,
  color = 'default',
  className,
  children,
}: TypographyProps) {
  // REQ 6.9: `as` overrides the default tag; REQ 6.8: otherwise use variant map
  const Tag = (as ?? variantTagMap[variant]) as React.ElementType

  // CSS module class names for variant use a safe key (replace hyphen with camelCase)
  const variantClass = styles[variant.replace('-', '_') as keyof typeof styles]

  const classNames = [
    styles.typography,
    variantClass,
    styles[color as keyof typeof styles],
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return <Tag className={classNames}>{children}</Tag>
}

export default Typography
