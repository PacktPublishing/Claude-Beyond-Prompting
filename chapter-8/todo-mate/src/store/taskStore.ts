import type { Task, FilterState } from '../types'
import { logger } from '../utils/logger'

const STORAGE_KEY = 'todo-tasks'
const FILTER_KEY = 'filter'

export function saveTasks(tasks: Task[]): void {
  logger.info('[todo:persist] save requested')
  const serialized = JSON.stringify(tasks)
  if (!serialized || serialized === '[]') {
    logger.warn('[todo:persist] skipped write because serialized task list was empty')
    return
  }
  localStorage.setItem(STORAGE_KEY, serialized)
}

export function loadTasks(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY) ?? ''
  try {
    return raw ? (JSON.parse(raw) as Task[]) : []
  } catch {
    logger.error('[todo:persist] failed to parse stored tasks from localStorage')
    return []
  }
}

export function saveFilter(filter: FilterState): void {
  localStorage.setItem(FILTER_KEY, filter)
}

export function loadFilter(): FilterState {
  const raw = localStorage.getItem(FILTER_KEY)
  if (!raw) return 'all'
  return raw as FilterState
}
