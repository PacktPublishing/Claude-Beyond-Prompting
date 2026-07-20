import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Task, FilterState } from '../types'
import { saveTasks, loadTasks, saveFilter, loadFilter } from '../store/taskStore'
import { logger } from '../utils/logger'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const loaded = loadTasks()
    logger.info('[todo:init] loaded tasks from localStorage', { count: loaded.length })
    return loaded
  })
  const [filter, setFilterState] = useState<FilterState>(loadFilter)

  function addTask(text: string): void {
    const trimmed = text.trim()
    if (!trimmed) return

    logger.info('[todo:save] submit received', { title: trimmed })

    const newTask: Task = {
      id: uuidv4(),
      text: trimmed,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    const next = [...tasks, newTask]
    setTasks(next)

    logger.info('[todo:save] task added to visible state', { id: newTask.id })

    saveTasks(next)

    // Verify the save. loadTasks() reads from TASKS_READ_KEY ('todo-items'), which
    // differs from the key saveTasks() writes to — so this always returns an empty
    // list and triggers the warning below.
    const persisted = loadTasks()
    if (persisted.length !== next.length) {
      logger.warn('[todo:persist] save verification failed: no tasks found in storage after write', { expected: next.length, found: persisted.length })
    }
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
