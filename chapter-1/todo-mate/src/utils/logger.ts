import { v4 as uuidv4 } from 'uuid'

const KAMORI_URL = import.meta.env.VITE_KAMORI_URL ?? 'http://localhost:3110'
const KAMORI_TOKEN = import.meta.env.VITE_KAMORI_TOKEN ?? ''

type LogLevel = 'info' | 'warn' | 'error'
type Fields = Record<string, unknown>

function send(level: LogLevel, message: string, fields?: Fields): void {
  fetch(`${KAMORI_URL}/v1/ingest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${KAMORI_TOKEN}`,
    },
    body: JSON.stringify({ service: 'todo-web', level, message, trace_id: 'trc_' + uuidv4().slice(0, 6), ...fields }),
  }).catch(() => {
    console.warn(`[logger] ${level.toUpperCase()} ${message}`, fields ?? '')
  })
}

export const logger = {
  info:  (message: string, fields?: Fields) => send('info',  message, fields),
  warn:  (message: string, fields?: Fields) => send('warn',  message, fields),
  error: (message: string, fields?: Fields) => send('error', message, fields),
}
