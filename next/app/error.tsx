'use client'

import { useEffect } from 'react'

// In Next.js 16, the retry callback is named `unstable_retry` (not `reset`).
export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <section className="text-center">
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          {error.message || 'An unexpected error occurred.'}
        </p>
        {error.digest && (
          <p className="mt-1 text-xs text-zinc-400">
            Error ID: <code>{error.digest}</code>
          </p>
        )}
        <button
          onClick={unstable_retry}
          className="mt-6 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Try again
        </button>
      </section>
    </main>
  )
}
