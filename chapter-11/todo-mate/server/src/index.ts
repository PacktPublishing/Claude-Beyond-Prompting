import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import { v4 as uuidv4 } from 'uuid'
import { logger } from './logger'
import type { Task } from '../../src/types'

const app = express()
const PORT = Number(process.env.PORT ?? 3000)

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL ?? 'http://localhost:5173' }))
app.use(express.json())

// Request logger — every inbound request goes to Kamori
app.use((req: Request, _res: Response, next: NextFunction) => {
  logger.info('request_received', {
    method: req.method,
    path: req.path,
  })
  next()
})

// ─── In-memory task store (replaced by localStorage on the client) ───────────
const tasks: Task[] = []

// ─── Routes ─────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'todo-api' })
})

app.get('/api/tasks', (_req, res) => {
  logger.info('tasks_listed', { count: tasks.length })
  res.json(tasks)
})

app.post('/api/tasks', (req: Request, res: Response) => {
  const { text } = req.body as { text?: string }
  if (!text?.trim()) {
    logger.warn('task_create_rejected', { reason: 'empty_text' })
    return res.status(400).json({ error: 'text is required' })
  }

  const task: Task = {
    id: uuidv4(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  }
  tasks.push(task)
  logger.info('task_created', { task_id: task.id, title: task.text })
  res.status(201).json(task)
})

app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params
  const idx = tasks.findIndex(t => t.id === id)
  if (idx === -1) {
    logger.warn('task_delete_not_found', { task_id: id })
    return res.status(404).json({ error: 'task not found' })
  }
  tasks.splice(idx, 1)
  logger.info('task_deleted', { task_id: id })
  res.status(204).send()
})

// ─── Error handler ───────────────────────────────────────────────────────────
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  logger.error('unhandled_error', { message: err.message })
  res.status(500).json({ error: 'internal server error' })
})

app.listen(PORT, () => {
  logger.info('server_started', { port: PORT })
  console.log(`[backend] listening on http://localhost:${PORT}`)
})
