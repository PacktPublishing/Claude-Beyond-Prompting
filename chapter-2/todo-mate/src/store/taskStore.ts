import type { Task } from '../types'

// BUG: write and read use different localStorage keys.
// saveTasks() writes to 'todo-tasks'; loadTasks() reads from 'todo-items'.
// Tasks appear to save correctly — the UI updates in memory — but they are
// gone after a page refresh because nothing was ever written to 'todo-items'.
const WRITE_KEY = 'todo-tasks'
const READ_KEY  = 'todo-items'

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(WRITE_KEY, JSON.stringify(tasks))
}

export function loadTasks(): Task[] {
  const raw = localStorage.getItem(READ_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as Task[]
  } catch {
    return []
  }
}
