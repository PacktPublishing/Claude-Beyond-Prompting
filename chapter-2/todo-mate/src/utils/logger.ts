import { v4 as uuidv4 } from "uuid";

const KAMORI_URL = import.meta.env.VITE_KAMORI_URL ?? "http://localhost:3110";
const KAMORI_TOKEN = import.meta.env.VITE_KAMORI_TOKEN ?? "";

type LogLevel = "info" | "warn" | "error";
type Fields = Record<string, unknown>;

function toLogfmt(fields: Record<string, unknown>): string {
  return Object.entries(fields)
    .map(([k, v]) => {
      const s = String(v);
      return /[\s="]/.test(s) ? `${k}="${s}"` : `${k}=${s}`;
    })
    .join(" ");
}

function send(level: LogLevel, message: string, fields?: Fields): void {
  const entry = { service: "todo-web", level, message, trace_id: "trc_" + uuidv4().slice(0, 6), ...fields };

  // // Always print to DevTools console so the reader can see and copy the log.
  // console.log(toLogfmt(entry))

  // Ship to Kamori — stored in its database and queryable via MCP in later chapters.
  fetch(`${KAMORI_URL}/v1/ingest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KAMORI_TOKEN}`,
    },
    body: JSON.stringify(entry),
  }).catch(() => {
    // Kamori unavailable — console output above is the only record.
  });
}

export const logger = {
  info: (message: string, fields?: Fields) => send("info", message, fields),
  warn: (message: string, fields?: Fields) => send("warn", message, fields),
  error: (message: string, fields?: Fields) => send("error", message, fields),
};
