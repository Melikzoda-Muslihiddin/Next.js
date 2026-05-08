import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About | My App',
  description: 'Learn more about our team and the technology behind My App.',
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <section>
        <h1 className="text-4xl font-bold tracking-tight">About Us</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          We build great software with modern, open-source tools.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Our Stack</h2>
        <ul className="mt-4 flex flex-col gap-1 text-zinc-600 dark:text-zinc-400">
          <li>Next.js 16 — App Router</li>
          <li>React 19 — Server &amp; Client Components</li>
          <li>TypeScript — Strict mode</li>
          <li>Tailwind CSS v4</li>
        </ul>
      </section>

      <Link
        href="/"
        className="mt-12 inline-block text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Back to Home
      </Link>
    </main>
  )
}
