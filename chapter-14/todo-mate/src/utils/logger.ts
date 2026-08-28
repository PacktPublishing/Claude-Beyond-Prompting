import { v4 as uuidv4 } from "uuid";

const KAMORI_URL = import.meta.env.VITE_KAMORI_URL ?? "http://localhost:3110";
const KAMORI_TOKEN = import.meta.env.VITE_KAMORI_TOKEN ?? "";

type LogLevel = "info" | "warn" | "error";
type Fields = Record<string, unknown>;

function formatFields(fields?: Fields): string {
  if (!fields || Object.keys(fields).length === 0) return "";
  const parts = Object.entries(fields).map(
    ([k, v]) => `${k}: ${JSON.stringify(v)}`
  );
  return ` { ${parts.join(", ")} }`;
}

function send(level: LogLevel, message: string, fields?: Fields): void {
  // Console output in Kamori format: [namespace] message { key: "value" }
  const line = `${message}${formatFields(fields)}`;
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);

  // A caller may pass an explicit trace_id to correlate the events of one
  // action; otherwise each event gets its own generated id.
  const { trace_id: provided, ...rest } = fields ?? {};
  const trace_id = (provided as string | undefined) ?? "trc_" + uuidv4().slice(0, 6);

  // Remote Kamori ingest
  const entry = { service: "todo-web", level, message, trace_id, ...rest };
  fetch(`${KAMORI_URL}/v1/ingest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KAMORI_TOKEN}`,
    },
    body: JSON.stringify(entry),
  }).catch(() => {
    // Kamori unavailable — DevTools console is the only record.
  });
}

export const logger = {
  info: (message: string, fields?: Fields) => send("info", message, fields),
  warn: (message: string, fields?: Fields) => send("warn", message, fields),
  error: (message: string, fields?: Fields) => send("error", message, fields),
};
