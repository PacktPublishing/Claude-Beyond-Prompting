import type { Task, FilterState } from '../types'

// BUG (from Chapter 2): saveTasks() writes to 'todo-tasks'; loadTasks() reads from 'todo-items'.
// Tasks appear to save — the UI updates in memory — but are gone after refresh because
// nothing is ever written to 'todo-items'.
const TASKS_WRITE_KEY = 'todo-tasks'
const TASKS_READ_KEY  = 'todo-items'

// BUG (from Chapter 3): saveFilter() writes to 'filter'; loadFilter() reads from 'filter-state'.
// The selected filter is never found on reload — always resets to 'all'.
const FILTER_WRITE_KEY = 'filter'
const FILTER_READ_KEY  = 'filter-state'

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(TASKS_WRITE_KEY, JSON.stringify(tasks))
}

export function loadTasks(): Task[] {
  const raw = localStorage.getItem(TASKS_READ_KEY) ?? ''
  try {
    return JSON.parse(raw) as Task[]
  } catch (e) {
    console.error('Failed to load tasks from localStorage')
    console.error(e)
    return []
  }
}

export function saveFilter(filter: FilterState): void {
  localStorage.setItem(FILTER_WRITE_KEY, filter)
}

export function loadFilter(): FilterState {
  const raw = localStorage.getItem(FILTER_READ_KEY)
  if (!raw) return 'all'
  return raw as FilterState
}
