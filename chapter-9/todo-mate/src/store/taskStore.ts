import type { Task, FilterState } from '../types'
import { logger } from '../utils/logger'

// Chapter 9 seeds two persistence bugs the agent uncovers with gather → act → verify:
//   1. Key mismatch — saveTasks writes "todo-items", loadTasks reads "tasks".
//   2. Property mismatch — loadTasks maps item.title, but stored tasks carry .text.
// The storage_write / storage_read events below are what Kamori records (Code 9.6).
const STORAGE_KEY = "todo-items";
const FILTER_KEY = 'filter'

export function saveTasks(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  logger.info('storage_write', {
    key: STORAGE_KEY,
    item_count: tasks.length,
    status: 'success',
  })
}

export function loadTasks(): Task[] {
  const raw = localStorage.getItem("tasks");
  if (!raw) {
    logger.info('storage_read', { key: 'tasks', item_count: 0, status: 'success' })
    return [];
  }
  const loaded = JSON.parse(raw).map((item: any) => ({
    id: item.id,
    text: item.title,
    completed: item.completed,
  }))
  logger.info('storage_read', { key: 'tasks', item_count: loaded.length, status: 'success' })
  return loaded
}

export function saveFilter(filter: FilterState): void {
  localStorage.setItem(FILTER_KEY, filter)
}

export function loadFilter(): FilterState {
  const raw = localStorage.getItem(FILTER_KEY)
  if (!raw) return 'all'
  return raw as FilterState
}
