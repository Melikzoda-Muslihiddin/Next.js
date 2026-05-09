"use client"
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../lib/hooks'
import { addTodo, editTodo, deleteTodo, toggleTodo } from '../lib/features/todos/todosSlice'

export default function TodoTable() {
  const todos = useAppSelector(state => state.todos.todos)
  const dispatch = useAppDispatch()
  
  const [newTask, setNewTask] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTask.trim()) {
      dispatch(addTodo(newTask.trim()))
      setNewTask('')
    }
  }

  const startEdit = (id: string, currentTitle: string) => {
    setEditingId(id)
    setEditTitle(currentTitle)
  }

  const saveEdit = (id: string) => {
    if (editTitle.trim()) {
      dispatch(editTodo({ id, title: editTitle.trim() }))
    }
    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-zinc-800/80 backdrop-blur-xl shadow-2xl rounded-[10px] border border-gray-100 dark:border-zinc-700 overflow-hidden">
        
        {/* Header / Add Form */}
        <div className="p-6 bg-gray-50 dark:bg-zinc-900/50 border-b border-gray-100 dark:border-zinc-700/50">
          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">Task Manager</h2>
          <form onSubmit={handleAdd} className="flex gap-4">
            <input 
              type="text" 
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="What needs to be done?" 
              className="flex-1 px-4 py-3 rounded-[6px] border border-gray-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow shadow-sm"
            />
            <button 
              type="submit" 
              disabled={!newTask.trim()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-[6px] shadow-md transition-colors"
            >
              Add Task
            </button>
          </form>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-zinc-900/30 text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold w-16">Status</th>
                <th className="px-6 py-4 font-semibold">Task</th>
                <th className="px-6 py-4 font-semibold w-40">Created</th>
                <th className="px-6 py-4 font-semibold text-right w-48">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-700/50">
              {todos.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    No tasks yet. Add one above!
                  </td>
                </tr>
              ) : (
                todos.map(todo => (
                  <tr key={todo.id} className="hover:bg-gray-50/80 dark:hover:bg-zinc-700/20 transition-colors group">
                    <td className="px-6 py-4 align-middle">
                      <button 
                        onClick={() => dispatch(toggleTodo(todo.id))}
                        className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 dark:border-zinc-600 hover:border-indigo-500'}`}
                      >
                        {todo.completed && (
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      {editingId === todo.id ? (
                        <input
                          autoFocus
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                          className="w-full px-3 py-2 rounded-[4px] border border-indigo-300 dark:border-indigo-500 bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      ) : (
                        <span className={`text-base font-medium transition-all ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'}`}>
                          {todo.title}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 align-middle text-sm text-gray-500 dark:text-gray-400">
                      {new Date(todo.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 align-middle text-right space-x-2">
                      {editingId === todo.id ? (
                        <>
                          <button onClick={() => saveEdit(todo.id)} className="px-3 py-1.5 text-sm font-semibold text-white bg-green-500 hover:bg-green-600 rounded-[4px] transition-colors">Save</button>
                          <button onClick={cancelEdit} className="px-3 py-1.5 text-sm font-semibold text-gray-600 dark:text-gray-300 bg-gray-200 dark:bg-zinc-700 hover:bg-gray-300 dark:hover:bg-zinc-600 rounded-[4px] transition-colors">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => startEdit(todo.id, todo.title)} 
                            className="px-3 py-1.5 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 dark:text-indigo-400 dark:bg-indigo-900/30 dark:hover:bg-indigo-900/50 rounded-[4px] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => dispatch(deleteTodo(todo.id))} 
                            className="px-3 py-1.5 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/30 dark:hover:bg-red-900/50 rounded-[4px] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
