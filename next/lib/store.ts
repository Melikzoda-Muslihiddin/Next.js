import { configureStore } from '@reduxjs/toolkit'
import { usersApi } from './features/users/usersApi'
import todosReducer from './features/todos/todosSlice'
import { setupListeners } from '@reduxjs/toolkit/query'

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      [usersApi.reducerPath]: usersApi.reducer,
      todos: todosReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(usersApi.middleware),
  })
  
  setupListeners(store.dispatch)
  return store
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
