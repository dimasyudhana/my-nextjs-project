'use client'

import { useEffect, useRef, useState } from 'react'

interface UseParallaxOptions {
  offset?: number
  speed?: number
}

/**
 * Hook untuk membuat parallax scrolling effect
 * Menghitung transform berdasarkan scroll position
 */
export function useParallax(options: UseParallaxOptions = {}) {
  const { offset = 0.5, speed = 1 } = options
  const ref = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!ref.current) return
    const translateY = scrollY * offset * speed
    ref.current.style.transform = `translateY(${translateY}px)`
  }, [scrollY, offset, speed])

  return ref
}
