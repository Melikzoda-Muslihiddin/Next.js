'use client'

import dynamic from 'next/dynamic'

// `ssr: false` is only valid inside a Client Component — hence this wrapper.
const HeavyChart = dynamic(() => import('./HeavyChart'), {
  ssr: false,
  loading: () => (
    <section className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h2 className="text-lg font-semibold">Monthly Revenue</h2>
      <div className="mt-6 flex items-end justify-between gap-2" style={{ height: '140px' }}>
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <div className="w-full animate-pulse rounded-t bg-zinc-200 dark:bg-zinc-700" style={{ height: '60%' }} />
            <div className="h-3 w-6 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        ))}
      </div>
    </section>
  ),
})

export default function AnalyticsLoader() {
  return <HeavyChart />
}
