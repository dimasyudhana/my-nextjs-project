import React from 'react'
import Link from 'next/link'
import type { StrapiPagination } from '@/types/strapi'
import styles from './Pagination.module.css'

export interface PaginationProps {
  pagination: StrapiPagination
  basePath: string        // e.g., '/articles' atau '/category/technology'
  currentPage: number
  className?: string
  showInfo?: boolean      // Tampilkan "Menampilkan X-Y dari Z hasil"
}

/**
 * Pagination — Molecule Component
 *
 * REQ 7.7  — Menampilkan jumlah total halaman = Math.ceil(pagination.total / pagination.pageSize)
 * REQ 7.8  — Membangun URL dengan format {basePath}?page={n} untuk setiap nomor halaman
 * REQ 14.4 — Merender kontrol navigasi dalam <nav aria-label="Paginasi"> dengan link deskriptif
 */
export function Pagination({
  pagination,
  basePath,
  currentPage,
  className,
  showInfo = false,
}: PaginationProps) {
  // REQ 7.7: Hitung total halaman menggunakan Math.ceil
  const pageCount = Math.ceil(pagination.total / pagination.pageSize)

  // Tidak ada yang ditampilkan jika hanya ada satu halaman atau kurang
  if (pageCount <= 1) return null

  const isFirst = currentPage <= 1
  const isLast = currentPage >= pageCount

  // REQ 7.8: Bangun URL dengan format {basePath}?page={n}
  function buildUrl(page: number): string {
    return `${basePath}?page=${page}`
  }

  // Kalkulasi range info untuk showInfo
  const rangeStart = (currentPage - 1) * pagination.pageSize + 1
  const rangeEnd = Math.min(currentPage * pagination.pageSize, pagination.total)

  return (
    // REQ 14.4: Render dalam <nav aria-label="Paginasi">
    <nav
      aria-label="Paginasi"
      className={[styles.pagination, className].filter(Boolean).join(' ')}
    >
      {showInfo && (
        <p className={styles.info} aria-live="polite">
          Menampilkan {rangeStart}–{rangeEnd} dari {pagination.total} hasil
        </p>
      )}

      <ul className={styles.list} role="list">
        {/* Tombol Sebelumnya */}
        <li className={styles.item}>
          {isFirst ? (
            // REQ 14.4: link dengan teks deskriptif; non-interaktif saat halaman pertama
            <span
              className={[styles.pageButton, styles.disabled].join(' ')}
              aria-disabled="true"
              aria-label="Halaman sebelumnya, tidak tersedia"
            >
              <ChevronLeftIcon />
              <span className={styles.srOnly}>Sebelumnya</span>
            </span>
          ) : (
            <Link
              href={buildUrl(currentPage - 1)}
              className={[styles.pageButton, styles.navButton].join(' ')}
              aria-label={`Pergi ke halaman sebelumnya, halaman ${currentPage - 1}`}
              rel="prev"
            >
              <ChevronLeftIcon />
              <span className={styles.srOnly}>Sebelumnya</span>
            </Link>
          )}
        </li>

        {/* Nomor Halaman */}
        {buildPageNumbers(currentPage, pageCount).map((page, index) => (
          <li key={`page-${index}-${page}`} className={styles.item}>
            {page === ELLIPSIS ? (
              <span className={styles.ellipsis} aria-hidden="true">…</span>
            ) : page === currentPage ? (
              // Halaman aktif saat ini
              <span
                className={[styles.pageButton, styles.active].join(' ')}
                aria-current="page"
                aria-label={`Halaman ${page}, halaman saat ini`}
              >
                {page}
              </span>
            ) : (
              // REQ 7.8: Link ke halaman dengan URL {basePath}?page={n}
              <Link
                href={buildUrl(page)}
                className={styles.pageButton}
                aria-label={`Pergi ke halaman ${page}`}
              >
                {page}
              </Link>
            )}
          </li>
        ))}

        {/* Tombol Berikutnya */}
        <li className={styles.item}>
          {isLast ? (
            <span
              className={[styles.pageButton, styles.disabled].join(' ')}
              aria-disabled="true"
              aria-label="Halaman berikutnya, tidak tersedia"
            >
              <span className={styles.srOnly}>Berikutnya</span>
              <ChevronRightIcon />
            </span>
          ) : (
            <Link
              href={buildUrl(currentPage + 1)}
              className={[styles.pageButton, styles.navButton].join(' ')}
              aria-label={`Pergi ke halaman berikutnya, halaman ${currentPage + 1}`}
              rel="next"
            >
              <span className={styles.srOnly}>Berikutnya</span>
              <ChevronRightIcon />
            </Link>
          )}
        </li>
      </ul>
    </nav>
  )
}

// ---- Helpers ----

const ELLIPSIS = -1

/**
 * Membangun array nomor halaman dengan ellipsis untuk navigasi yang rapi.
 * Contoh untuk 10 halaman dengan currentPage=5: [1, -1, 4, 5, 6, -1, 10]
 */
function buildPageNumbers(current: number, total: number): number[] {
  if (total <= 7) {
    // Cukup kecil untuk tampilkan semua
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages: number[] = []
  const delta = 1 // Jumlah halaman di sekitar halaman saat ini

  const left = Math.max(2, current - delta)
  const right = Math.min(total - 1, current + delta)

  pages.push(1)

  if (left > 2) {
    pages.push(ELLIPSIS)
  }

  for (let p = left; p <= right; p++) {
    pages.push(p)
  }

  if (right < total - 1) {
    pages.push(ELLIPSIS)
  }

  pages.push(total)

  return pages
}

// ---- Icon Components ----

function ChevronLeftIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

export default Pagination
