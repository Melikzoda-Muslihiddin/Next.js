"use client"
import { useGetUsersQuery } from '../lib/features/users/usersApi'

export default function UserList() {
  const { data: users, error, isLoading } = useGetUsersQuery()

  if (isLoading) return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-t-4 border-indigo-500 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-r-4 border-purple-500 animate-spin"></div>
        <div className="absolute inset-4 rounded-full border-b-4 border-pink-500 animate-spin"></div>
      </div>
    </div>
  )
  if (error) return <div className="text-center p-10 text-red-500 font-semibold text-lg">Failed to fetch users. Please try again later.</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 py-12 max-w-7xl mx-auto">
      {users?.map(user => (
        <div key={user.id} className="group bg-white dark:bg-zinc-800/80 backdrop-blur-xl rounded-[5px] p-6 shadow-lg border border-gray-100 dark:border-zinc-700/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out">
          <div className="flex items-center gap-5 mb-6">
            <div className="relative">
              <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-[4px] object-cover shadow-inner group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 border-2 border-white dark:border-zinc-800 rounded-full shadow-sm"></div>
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-500 transition-colors">{user.name}</h3>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-zinc-700/50 px-3 py-1 rounded-[3px] inline-block">User ID: {user.id}</p>
            </div>
          </div>
          <button className="mt-2 w-full py-3 bg-gray-50 dark:bg-zinc-700 text-gray-900 dark:text-white font-bold rounded-[4px] shadow-sm hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white transition-all duration-300 transform active:scale-95">
            View Full Profile
          </button>
        </div>
      ))}
    </div>
  )
}
