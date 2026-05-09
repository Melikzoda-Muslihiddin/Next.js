import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

interface TodosState {
  todos: Todo[];
}

const initialState: TodosState = {
  todos: [
    { id: '1', title: 'Learn Next.js App Router', completed: true, createdAt: Date.now() - 100000 },
    { id: '2', title: 'Master Redux Toolkit', completed: false, createdAt: Date.now() },
  ],
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.todos.unshift({
        id: crypto.randomUUID(),
        title: action.payload,
        completed: false,
        createdAt: Date.now(),
      });
    },
    editTodo: (state, action: PayloadAction<{ id: string; title: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

export const { addTodo, editTodo, deleteTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;
