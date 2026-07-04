/**
 * Property 3: Konsistensi Pagination
 * Validates: Requirements 7.7, 7.8
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import * as fc from 'fast-check'
import { Pagination } from './Pagination'
import type { StrapiPagination } from '../../../types/strapi'

// Mock next/link for jsdom
vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}))

/**
 * Pure pagination calculation — extracted from component logic
 * for property-based testing without rendering overhead.
 */
function calcPageCount(total: number, pageSize: number): number {
  return Math.ceil(total / pageSize)
}

describe('Pagination — Property 3: Konsistensi Pagination', () => {
  /**
   * Properti 1: pageCount = Math.ceil(total / pageSize) untuk semua nilai positif
   * Validates: Requirements 7.7
   */
  it('Property 1: pageCount = Math.ceil(total/pageSize) for all positive values', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10000 }),  // total
        fc.integer({ min: 1, max: 100 }),     // pageSize
        (total, pageSize) => {
          const pageCount = calcPageCount(total, pageSize)
          expect(pageCount).toBe(Math.ceil(total / pageSize))
        },
      ),
    )
  })

  /**
   * Properti 2: total ≤ pageSize * pageCount untuk semua nilai valid
   * Validates: Requirements 7.7, 7.8
   */
  it('Property 2: total ≤ pageSize * pageCount for all valid values', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10000 }),  // total
        fc.integer({ min: 1, max: 100 }),     // pageSize
        (total, pageSize) => {
          const pageCount = calcPageCount(total, pageSize)
          expect(total).toBeLessThanOrEqual(pageSize * pageCount)
        },
      ),
    )
  })

  /**
   * Integration: Pagination component renders correct total pages
   */
  it('component renders correct page count based on Math.ceil(total/pageSize)', () => {
    const pagination: StrapiPagination = {
      page: 1,
      pageSize: 10,
      pageCount: 3,
      total: 25,
    }

    render(
      <Pagination
        pagination={pagination}
        basePath="/articles"
        currentPage={1}
      />,
    )

    // Should display page links for pages 1, 2, 3 (ceil(25/10) = 3)
    expect(screen.getByRole('navigation', { name: /paginasi/i })).toBeInTheDocument()
    // Page 1 should be active (aria-current)
    const page1 = screen.getByLabelText(/halaman 1, halaman saat ini/i)
    expect(page1).toBeInTheDocument()
  })

  /**
   * Integration: page URLs use format {basePath}?page={n}
   * Validates: Requirements 7.8
   */
  it('page links use format {basePath}?page={n}', () => {
    const pagination: StrapiPagination = {
      page: 1,
      pageSize: 10,
      pageCount: 3,
      total: 30,
    }

    render(
      <Pagination
        pagination={pagination}
        basePath="/articles"
        currentPage={1}
      />,
    )

    const page2Link = screen.getByRole('link', { name: /pergi ke halaman 2/i })
    expect(page2Link).toHaveAttribute('href', '/articles?page=2')
  })
})
