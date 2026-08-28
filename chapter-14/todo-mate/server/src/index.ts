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

// Request logger — every inbound request goes to Kamori. The frontend forwards
// a per-action correlation id in `x-trace-id`; we thread it onto the request so
// every backend event for this action shares the same trace_id in Kamori.
app.use((req: Request, _res: Response, next: NextFunction) => {
  const traceId = req.header('x-trace-id') ?? undefined
  ;(req as Request & { traceId?: string }).traceId = traceId
  logger.info('request_received', {
    trace_id: traceId,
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

app.get('/api/tasks', (req: Request, res: Response) => {
  const traceId = (req as Request & { traceId?: string }).traceId
  logger.info('tasks_listed', { trace_id: traceId, count: tasks.length })
  res.json(tasks)
})

app.post('/api/tasks', (req: Request, res: Response) => {
  const traceId = (req as Request & { traceId?: string }).traceId
  const { text } = req.body as { text?: string }
  if (!text?.trim()) {
    logger.warn('task_create_rejected', { trace_id: traceId, reason: 'empty_text' })
    return res.status(400).json({ error: 'text is required' })
  }

  const task: Task = {
    id: uuidv4(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  }
  tasks.push(task)
  logger.info('task_created', { trace_id: traceId, task_id: task.id, title: task.text })
  res.status(201).json(task)
})

app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const traceId = (req as Request & { traceId?: string }).traceId
  const { id } = req.params
  const idx = tasks.findIndex(t => t.id === id)
  if (idx === -1) {
    logger.warn('task_delete_not_found', { trace_id: traceId, task_id: id })
    return res.status(404).json({ error: 'task not found' })
  }
  tasks.splice(idx, 1)
  logger.info('task_deleted', { trace_id: traceId, task_id: id })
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
