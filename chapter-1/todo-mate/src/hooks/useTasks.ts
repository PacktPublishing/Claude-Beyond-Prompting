import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Task, FilterState } from '../types'
import { loadTasks, saveTasks } from '../store/taskStore'
import { logger } from '../utils/logger'

export function useTasks() {
  // loadTasks() returns null when localStorage is empty (chapter 1 bug).
  // The type is Task[] | null here — TaskList will crash when it maps over null.
  const [tasks, setTasks] = useState<Task[] | null>(loadTasks)
  const [filter, setFilter] = useState<FilterState>('all')

  function addTask(text: string): void {
    const trimmed = text.trim()
    if (!trimmed) return

    const newTask: Task = {
      id: uuidv4(),
      text: trimmed,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    const next = [...(tasks ?? []), newTask]
    setTasks(next)
    saveTasks(next)
    logger.info('task_created', { task_id: newTask.id, title: trimmed })
  }

  function toggleTask(id: string): void {
    const next = (tasks ?? []).map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    setTasks(next)
    saveTasks(next)

    const task = next.find(t => t.id === id)
    logger.info(task?.completed ? 'task_completed' : 'task_reopened', { task_id: id })
  }

  function deleteTask(id: string): void {
    const next = (tasks ?? []).filter(t => t.id !== id)
    setTasks(next)
    saveTasks(next)
    logger.info('task_deleted', { task_id: id })
  }

  // BUG: when tasks is null, filtered is also null — TaskList receives null and crashes.
  const filtered = tasks === null ? null : tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = (tasks ?? []).filter(t => !t.completed).length

  return { tasks, filtered, filter, setFilter, addTask, toggleTask, deleteTask, activeCount }
}
