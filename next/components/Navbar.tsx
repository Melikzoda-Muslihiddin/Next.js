"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const navLinks = [
    { name: 'Users', path: '/' },
    { name: 'Todos', path: '/todos' },
  ]

  return (
    <nav className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-[6px] bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg leading-none">N</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-gray-900 dark:text-white">MiniProject</span>
            </Link>
            
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.path
                return (
                  <Link 
                    key={link.path} 
                    href={link.path}
                    className={`px-4 py-2 rounded-[6px] text-sm font-semibold transition-all ${
                      isActive 
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-zinc-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
