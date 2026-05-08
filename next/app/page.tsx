import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'My App — Home',
  description: 'A production-ready Next.js 16 boilerplate with App Router, TypeScript, and modern best practices.',
  openGraph: {
    title: 'My App — Home',
    description: 'A production-ready Next.js 16 boilerplate with App Router, TypeScript, and modern best practices.',
    url: 'https://example.com',
    siteName: 'My App',
    type: 'website',
    locale: 'en_US',
  },
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <section>
        <h1 className="text-4xl font-bold tracking-tight">My App</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          A production-ready Next.js 16 boilerplate demonstrating App Router patterns.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Pages</h2>
        <nav className="mt-4">
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/about" className="text-blue-600 hover:underline dark:text-blue-400">
                /about — Static route
              </Link>
            </li>
            <li>
              <Link href="/product/42" className="text-blue-600 hover:underline dark:text-blue-400">
                /product/42 — Dynamic route
              </Link>
            </li>
            <li>
              <Link href="/analytics" className="text-blue-600 hover:underline dark:text-blue-400">
                /analytics — Code splitting with next/dynamic
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </main>
  )
}
