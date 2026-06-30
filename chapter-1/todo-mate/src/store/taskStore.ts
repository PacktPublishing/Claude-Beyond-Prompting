import type { Task } from '../types'

const STORAGE_KEY = 'todo-items'

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

// BUG (chapter 1): returns null when localStorage is empty instead of [].
// This causes TaskList to crash with:
//   TypeError: Cannot read properties of null (reading 'map')
//       at TaskList.jsx:18
export function loadTasks(): Task[] | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Task[]
  } catch {
    return null
  }
}
