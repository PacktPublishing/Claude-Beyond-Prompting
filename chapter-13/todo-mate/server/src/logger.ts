import { KamoriClient } from '@usekamori/sdk'
import { v4 as uuidv4 } from 'uuid'

const client = new KamoriClient({
  url: process.env.KAMORI_URL ?? 'http://localhost:3110',
  token: process.env.INGEST_TOKEN ?? '',
  flushOnExit: true,
})

type LogLevel = 'info' | 'warn' | 'error'
type Fields = Record<string, unknown>

function send(level: LogLevel, message: string, fields?: Fields): void {
  // An explicit trace_id (forwarded from the frontend via x-trace-id) correlates
  // this event with the rest of the action; otherwise each event gets its own.
  const { trace_id: provided, ...rest } = fields ?? {}
  const trace_id = (provided as string | undefined) ?? 'trc_' + uuidv4().slice(0, 6)
  try {
    client.log({ level, service: 'todo-api', message, trace_id, ...rest })
  } catch (err) {
    process.stderr.write(`[logger] Kamori unavailable: ${err}\n`)
  }
}

export const logger = {
  info:  (message: string, fields?: Fields) => send('info',  message, fields),
  warn:  (message: string, fields?: Fields) => send('warn',  message, fields),
  error: (message: string, fields?: Fields) => send('error', message, fields),
}
