import { create } from 'zustand'
import data from '../data.json'

const useAppStore = create((set) => ({
  todos: [
    { id: 1, text: 'Купить iPhone 14', completed: false },
    { id: 2, text: 'Заказать книгу по React', completed: true },
    { id: 3, text: 'Проверить наличие джинсов', completed: false },
  ],
  products: data.products,
  categories: data.categories,
  selectedCategoryId: null, // null означает "Все категории"

  addTodo: (text) =>
    set((state) => ({
      todos: [
        {
          id: Date.now(),
          text,
          completed: false,
        },
        ...state.todos,
      ],
    })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),

  setCategory: (categoryId) => set({ selectedCategoryId: categoryId }),
}))

export default useAppStore

