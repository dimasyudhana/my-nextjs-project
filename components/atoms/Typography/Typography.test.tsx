import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Typography } from './Typography'

describe('Typography', () => {
  it('variant="h1" renders an <h1> element', () => {
    render(<Typography variant="h1">Heading</Typography>)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('variant="h2" renders an <h2> element', () => {
    render(<Typography variant="h2">Heading 2</Typography>)
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  it('variant="body" renders a <p> element', () => {
    render(<Typography variant="body">Body text</Typography>)
    const el = screen.getByText('Body text')
    expect(el.tagName).toBe('P')
  })

  it('variant="caption" renders a <span> element', () => {
    render(<Typography variant="caption">Caption</Typography>)
    const el = screen.getByText('Caption')
    expect(el.tagName).toBe('SPAN')
  })

  it('prop as="p" overrides default tag for h1 variant', () => {
    render(<Typography variant="h1" as="p">Override</Typography>)
    const el = screen.getByText('Override')
    expect(el.tagName).toBe('P')
  })

  it('prop as="span" overrides default tag for body variant', () => {
    render(<Typography variant="body" as="span">Override span</Typography>)
    const el = screen.getByText('Override span')
    expect(el.tagName).toBe('SPAN')
  })
})
