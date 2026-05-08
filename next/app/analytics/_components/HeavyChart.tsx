'use client'

const BAR_DATA = [40, 65, 50, 80, 60, 90, 75]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']

export default function HeavyChart() {
  return (
    <section className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h2 className="text-lg font-semibold">Monthly Revenue</h2>
      <p className="mt-1 text-sm text-zinc-500">Simulated chart — loaded lazily.</p>

      <div className="mt-6 flex items-end justify-between gap-2" style={{ height: '140px' }}>
        {BAR_DATA.map((value, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-1">
            <div
              className="w-full rounded-t bg-blue-500"
              style={{ height: `${value}%` }}
            />
            <span className="text-xs text-zinc-500">{MONTHS[index]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
