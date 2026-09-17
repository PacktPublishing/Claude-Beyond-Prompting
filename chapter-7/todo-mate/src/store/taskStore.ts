import type { Task, FilterState } from '../types'
import { logger } from '../utils/logger'

// Persistence bug (carried forward, diagnosed and fixed in Chapter 9): saveTasks
// writes "todo-items" but loadTasks reads "tasks", so nothing survives a reload.
const TASKS_WRITE_KEY = 'todo-items'
const TASKS_READ_KEY  = 'tasks'

const FILTER_WRITE_KEY = 'filter'
const FILTER_READ_KEY  = 'filter-state'

export function saveTasks(tasks: Task[]): void {
  logger.info('[todo:persist] save requested')
  localStorage.setItem(TASKS_WRITE_KEY, JSON.stringify(tasks))
}

export function loadTasks(): Task[] {
  const raw = localStorage.getItem(TASKS_READ_KEY) ?? ''
  try {
    return raw ? (JSON.parse(raw) as Task[]) : []
  } catch {
    logger.error('[todo:persist] failed to parse stored tasks from localStorage')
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
