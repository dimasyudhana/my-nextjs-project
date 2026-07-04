import { QueryClient } from '@tanstack/react-query'

/**
 * Shared QueryClient instance with sensible defaults.
 *
 * - staleTime: 60s — data is considered fresh for 1 minute, so repeated
 *   requests within the same session don't trigger new HTTP calls.
 * - gcTime: 5min — unused query cache entries are garbage-collected after
 *   5 minutes of inactivity.
 *
 * Requirements: 10.4
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,       // 1 minute
      gcTime: 5 * 60 * 1000,      // 5 minutes
    },
  },
})
