import { KamoriClient } from '@usekamori/sdk'

const client = new KamoriClient({
  url: process.env.KAMORI_URL ?? 'http://localhost:3110',
  token: process.env.INGEST_TOKEN ?? '',
  flushOnExit: true,
})

type LogLevel = 'info' | 'warn' | 'error'
type Fields = Record<string, unknown>

function send(level: LogLevel, message: string, fields?: Fields): void {
  try {
    client.log({ level, service: 'todo-api', message, ...fields })
  } catch (err) {
    process.stderr.write(`[logger] Kamori unavailable: ${err}\n`)
  }
}

export const logger = {
  info:  (message: string, fields?: Fields) => send('info',  message, fields),
  warn:  (message: string, fields?: Fields) => send('warn',  message, fields),
  error: (message: string, fields?: Fields) => send('error', message, fields),
}
