'use client'

import { useEffect } from 'react'
import { ErrorPage } from '@/components/error-page'

export default function FrontendError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return <ErrorPage code={500} onRetry={reset} />
}
