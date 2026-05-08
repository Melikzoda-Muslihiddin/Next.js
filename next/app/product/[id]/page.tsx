import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

// In Next.js 16, params is a Promise — always await it.
type Params = Promise<{ id: string }>

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  const { id } = await params

  return {
    title: `Product #${id} | My App`,
    description: `Details and pricing for product ${id}.`,
    openGraph: {
      title: `Product #${id} | My App`,
      description: `Details and pricing for product ${id}.`,
    },
  }
}

export default async function ProductPage({ params }: { params: Params }) {
  const { id } = await params

  if (!/^\d+$/.test(id)) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <section>
        <h1 className="text-4xl font-bold tracking-tight">Product #{id}</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Showing details for product with ID <strong>{id}</strong>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Specifications</h2>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          <dt className="font-medium">SKU</dt>
          <dd className="text-zinc-600 dark:text-zinc-400">PROD-{id.padStart(6, '0')}</dd>
          <dt className="font-medium">Category</dt>
          <dd className="text-zinc-600 dark:text-zinc-400">Electronics</dd>
          <dt className="font-medium">In Stock</dt>
          <dd className="text-zinc-600 dark:text-zinc-400">Yes</dd>
        </dl>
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
