'use client'

import React, { useState, useCallback } from 'react'
import styles from './SearchBar.module.css'

export interface SearchBarProps {
  defaultValue?: string
  placeholder?: string
  onSearch?: (query: string) => void  // Client-side callback
  action?: string                     // Form action URL untuk SSR search
  className?: string
  autoFocus?: boolean
}

/**
 * SearchBar — Molecule Component
 *
 * REQ 7.9  — Tidak memanggil `onSearch` jika panjang input < 2 karakter
 * REQ 7.10 — Mendukung form submission SSR via prop `action`
 * REQ 14.5 — Merender <input type="search"> dengan label yang terkait secara eksplisit
 */
export function SearchBar({
  defaultValue = '',
  placeholder = 'Cari artikel…',
  onSearch,
  action,
  className,
  autoFocus = false,
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)

  // REQ 7.9: Hanya panggil onSearch jika panjang input >= 2 karakter
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      setValue(newValue)

      if (onSearch && newValue.length >= 2) {
        onSearch(newValue)
      }
    },
    [onSearch],
  )

  // Untuk form submission client-side (ketika action tidak disediakan dan onSearch ada)
  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      // REQ 7.10: Jika action disediakan, biarkan browser melakukan navigasi native
      if (action) return

      e.preventDefault()

      // REQ 7.9: Jangan panggil onSearch jika panjang < 2 karakter
      if (onSearch && value.length >= 2) {
        onSearch(value)
      }
    },
    [action, onSearch, value],
  )

  return (
    <form
      role="search"
      // REQ 7.10: Saat `action` dikonfigurasi, dukung form submission SSR ke URL tersebut
      action={action}
      method={action ? 'get' : undefined}
      onSubmit={handleSubmit}
      className={[styles.form, className].filter(Boolean).join(' ')}
    >
      {/* REQ 14.5: Label terkait secara eksplisit via htmlFor */}
      <label htmlFor="search-input" className={styles.srOnly}>
        Cari
      </label>

      {/* Search icon — purely decorative */}
      <span className={styles.icon} aria-hidden="true">
        <SearchIcon />
      </span>

      {/* REQ 14.5: <input type="search"> */}
      <input
        id="search-input"
        type="search"
        name="q"
        value={value}
        defaultValue={undefined}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        className={styles.input}
        onChange={handleChange}
        aria-label="Cari"
      />

      {/* Submit button untuk aksesibilitas keyboard */}
      <button type="submit" className={styles.submitButton} aria-label="Kirim pencarian">
        <SearchIcon />
      </button>
    </form>
  )
}

// ---- Icon Component ----

function SearchIcon() {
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
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

export default SearchBar
