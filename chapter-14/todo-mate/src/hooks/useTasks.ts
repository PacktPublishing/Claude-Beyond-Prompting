import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Task, FilterState } from '../types'
import { saveTasks, loadTasks, saveFilter, loadFilter } from '../store/taskStore'
import { logger } from '../utils/logger'
import { newTraceId } from '../utils/trace'
import { createTaskOnServer, listTasksFromServer } from '../utils/api'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    // One correlation id for the whole page-load / hydrate action.
    const traceId = newTraceId()
    logger.info('page_refresh', { trace_id: traceId })
    const loaded = loadTasks(traceId)
    // Mirror-read from the backend so the trace spans both services.
    void listTasksFromServer(traceId)
    return loaded
  })
  const [filter, setFilterState] = useState<FilterState>(loadFilter)

  function addTask(text: string): void {
    const trimmed = text.trim()
    if (!trimmed) return

    // One correlation id shared by every event of this Add action; it is
    // forwarded to the backend so Kamori can stitch the chain together.
    const traceId = newTraceId()

    const newTask: Task = {
      id: uuidv4(),
      text: trimmed,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    logger.info('task_created', { trace_id: traceId, task_id: newTask.id, title: newTask.text })

    // Sync to the backend mirror store — emits todo-api events under the same trace.
    void createTaskOnServer(trimmed, traceId)

    const next = [...tasks, newTask]
    setTasks(next)
    saveTasks(next, traceId)
  }

  function toggleTask(id: string): void {
    const traceId = newTraceId()
    const next = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    setTasks(next)
    saveTasks(next, traceId)
  }

  function deleteTask(id: string): void {
    const traceId = newTraceId()
    const next = tasks.filter(t => t.id !== id)
    setTasks(next)
    saveTasks(next, traceId)
  }

  function setFilter(f: FilterState): void {
    setFilterState(f)
    saveFilter(f)
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = tasks.filter(t => !t.completed).length

  return { tasks, filtered, filter, setFilter, addTask, toggleTask, deleteTask, activeCount }
}
