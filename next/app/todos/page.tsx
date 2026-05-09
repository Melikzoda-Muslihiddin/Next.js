import type { Metadata } from 'next'
import TodoTable from '../../components/TodoTable'

export const metadata: Metadata = {
  title: 'Todos | Next.js',
  description: 'Manage your tasks with Redux Toolkit.',
}

export default function TodosPage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-1/4 w-[800px] h-[400px] bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl -z-10 pointer-events-none rounded-full"></div>
      
      <div className="mx-auto max-w-7xl px-6 py-16 relative z-10">
        <header className="text-center mb-10 space-y-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Tasks</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Manage your daily goals using Redux Toolkit state management.
          </p>
        </header>

        <section>
          <TodoTable />
        </section>
      </div>
    </main>
  )
}
