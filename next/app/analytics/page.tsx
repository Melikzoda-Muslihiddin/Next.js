import type { Metadata } from 'next'
import Link from 'next/link'
import AnalyticsLoader from './_components/AnalyticsLoader'

export const metadata: Metadata = {
  title: 'Analytics | My App',
  description: 'View application analytics and performance metrics.',
}

// This page is a Server Component.
// HeavyChart is lazy-loaded on the client via AnalyticsLoader (a Client Component).
export default function AnalyticsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <section>
        <h1 className="text-4xl font-bold tracking-tight">Analytics</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          The chart below is loaded lazily via{' '}
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">next/dynamic</code>{' '}
          with <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">ssr: false</code>.
          It is excluded from the initial JS bundle.
        </p>
      </section>

      <div className="mt-10">
        <AnalyticsLoader />
      </div>

      <Link
        href="/"
        className="mt-12 inline-block text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Back to Home
      </Link>
    </main>
  )
}
