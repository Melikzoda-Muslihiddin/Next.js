import type { Metadata } from 'next'
import UserList from '../components/UserList'

export const metadata: Metadata = {
  title: 'RTK Query Users | Next.js',
  description: 'A beautiful mini-project showcasing RTK Query and Next.js App Router.',
}

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-gradient-to-b from-indigo-500/20 to-transparent blur-3xl -z-10 pointer-events-none rounded-full"></div>
      
      <div className="mx-auto max-w-7xl px-6 py-20 relative z-10">
        <header className="text-center mb-16 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/50 mb-4">
            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Live Data Integration
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Talent</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            A lightning-fast, beautifully designed mini-project demonstrating Next.js App Router with Redux Toolkit Query and MockAPI.
          </p>
        </header>

        <section>
          <UserList />
        </section>
      </div>
    </main>
  )
}
