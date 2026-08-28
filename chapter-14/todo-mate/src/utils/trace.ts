import { v4 as uuidv4 } from "uuid";

// A short correlation id shared by every log line in one user action.
// The same id is threaded through the frontend's own events and forwarded
// to the backend (the `x-trace-id` header, see utils/api.ts), so Kamori's
// trace_logs can reconstruct the whole todo-web + todo-api chain for one
// Add or one page load.
export function newTraceId(): string {
  return "trc_" + uuidv4().slice(0, 6);
}
