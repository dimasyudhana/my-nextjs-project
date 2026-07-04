'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '../lib/query-client'

/**
 * Client-side wrapper that provides TanStack Query context to the component tree.
 * Uses the shared singleton queryClient defined in lib/query-client.ts.
 *
 * Requirements: 10.1
 */
export default function QueryProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
