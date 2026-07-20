import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Task, FilterState } from '../types'
import { saveTasks, loadTasks, saveFilter, loadFilter } from '../store/taskStore'
import { logger } from '../utils/logger'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    // Hydrate visible state from localStorage on mount (loadTasks reads the store).
    logger.info('page_refresh')
    return loadTasks()
  })
  const [filter, setFilterState] = useState<FilterState>(loadFilter)

  function addTask(text: string): void {
    const trimmed = text.trim()
    if (!trimmed) return

    const newTask: Task = {
      id: uuidv4(),
      text: trimmed,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    logger.info('task_created', { task_id: newTask.id, title: newTask.text })

    const next = [...tasks, newTask]
    setTasks(next)

    saveTasks(next)
  }

  function toggleTask(id: string): void {
    const next = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    setTasks(next)
    saveTasks(next)
  }

  function deleteTask(id: string): void {
    const next = tasks.filter(t => t.id !== id)
    setTasks(next)
    saveTasks(next)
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
