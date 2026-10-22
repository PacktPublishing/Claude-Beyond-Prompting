/**
 * mock-kamori-server.ts
 *
 * An in-process stand-in for Kamori's MCP server, used by `kamori-investigation.ts` when no
 * real Kamori endpoint is configured. Its only purpose is to keep the Chapter 13 CONNECTED
 * investigation runnable without the Docker stack — a thin, honest simulation of connected
 * retrieval, not a log store.
 *
 * It also makes a second Chapter 13 point concrete: an MCP server can be a remote HTTP endpoint
 * OR an in-process one. This uses the Agent SDK's in-process "sdk" transport (createSdkMcpServer
 * + tool). Because the server is named "kamori", its tools are exposed to the loop under the same
 * names as the real server — mcp__kamori__list_services, mcp__kamori__search_logs, and so on — so
 * `kamori-investigation.ts` grants the identical allowedTools whether it talks to this mock or to
 * http://localhost:3111/mcp. Local vs remote is deployment; the client/server roles do not change.
 *
 * The fixtures below encode ToDo Mate Bug 3, which has TWO independent faults in taskStore.ts:
 *   Fault 1 — key mismatch: writes land on write_key "todo-items" but reads come from read_key
 *             "tasks", so a refresh reads an empty key and tasks disappear.
 *   Fault 2 — property mismatch: loadTasks maps item.title, but saved items carry .text, so once
 *             the key is aligned the loaded rows have no text and render blank.
 * Fault 2 only appears at runtime AFTER the key is aligned, so its evidence comes from a later
 * session in which a developer had already tried the key fix and refreshed — that read is
 * pre-seeded here (trace trc_7c3d0e) so a single observational run can surface both faults without
 * editing code. The logs are evidence, not a verdict: the investigation must still correlate each
 * fault with the repository.
 *
 * Read-only, exactly like the real Kamori connection: these tools query fixtures; nothing writes.
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 */
import { createSdkMcpServer, tool } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";

type LogRow = {
  id: string;
  service: string;
  level: string;
  message: string;
  trace_id: string;
  received_at: string;
  [field: string]: unknown;
};

// A small, coherent slice of runtime evidence for Bug 3. Three traces tell the story:
//   trc_51y8un — a completion toggle that persisted to write_key "todo-items"
//   trc_51yc4t — the page reload that read from read_key "tasks" and found nothing (fault 1)
//   trc_7c3d0e — a later reload, after the key was aligned to "todo-items": rows load but every
//                one is missing its text (mapped_text_missing), exposing fault 2
const LOGS: LogRow[] = [
  {
    id: "log_0001",
    service: "todo-web",
    level: "info",
    message: "task_toggle",
    trace_id: "trc_51y8un",
    task_id: "t-42",
    to: "done",
    received_at: "2025-09-28T01:59:58.101Z",
  },
  {
    id: "log_0002",
    service: "todo-api",
    level: "info",
    message: "PATCH /api/tasks/t-42 200",
    trace_id: "trc_51y8un",
    task_id: "t-42",
    received_at: "2025-09-28T01:59:58.187Z",
  },
  {
    id: "log_0003",
    service: "todo-web",
    level: "info",
    message: "storage_write",
    trace_id: "trc_51y8un",
    write_key: "todo-items",
    item_count: 5,
    status: "success",
    received_at: "2025-09-28T01:59:58.203Z",
  },
  {
    id: "log_0004",
    service: "todo-web",
    level: "info",
    message: "page_refresh",
    trace_id: "trc_51yc4t",
    received_at: "2025-09-28T02:00:42.402Z",
  },
  {
    id: "log_0005",
    service: "todo-web",
    level: "info",
    message: "storage_read",
    trace_id: "trc_51yc4t",
    read_key: "tasks",
    item_count: 0,
    mapped_text_missing: 0,
    status: "empty",
    received_at: "2025-09-28T02:00:42.418Z",
  },
  // trc_7c3d0e — a later reload, after a developer aligned the read key to "todo-items".
  // The rows now load (item_count 1) but every one is missing its text (mapped_text_missing 1):
  // fault 1 is gone, fault 2 is exposed.
  {
    id: "log_0006",
    service: "todo-web",
    level: "info",
    message: "page_refresh",
    trace_id: "trc_7c3d0e",
    received_at: "2025-09-28T02:05:16.700Z",
  },
  {
    id: "log_0007",
    service: "todo-web",
    level: "info",
    message: "storage_read",
    trace_id: "trc_7c3d0e",
    read_key: "todo-items",
    item_count: 1,
    mapped_text_missing: 1,
    status: "success",
    received_at: "2025-09-28T02:05:16.712Z",
  },
  {
    id: "log_0008",
    service: "todo-web",
    level: "info",
    message: "task_list_rendered",
    trace_id: "trc_7c3d0e",
    rendered_count: 1,
    blank_text_count: 1,
    received_at: "2025-09-28T02:05:16.740Z",
  },
];

const SERVICES = ["todo-api", "todo-web"];

function textResult(value: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }] };
}

// One handler per Kamori tool the Bug 3 investigation actually needs — find, read, trace.
// Each mirrors the shape (and read-only posture) of the real Kamori MCP tool of the same name.
export const mockKamoriServer = createSdkMcpServer({
  name: "kamori",
  version: "0.0.0-mock",
  tools: [
    tool(
      "list_services",
      "List the services currently logging to Kamori.",
      {},
      async () => textResult(SERVICES),
    ),

    tool(
      "search_logs",
      "Full-text search over log messages and structured fields. Supports OR between terms " +
        "(e.g. \"storage_write OR storage_read\"). Optionally scope by service.",
      {
        query: z.string().describe("Search text; terms joined by OR are matched individually."),
        service: z.string().optional().describe("Restrict to one service, e.g. todo-web."),
        limit: z.number().optional().describe("Max rows to return (default 20)."),
      },
      async ({ query, service, limit }) => {
        const terms = query
          .split(/\s+OR\s+/i)
          .map((t) => t.trim().replace(/^"|"$/g, "").toLowerCase())
          .filter(Boolean);
        const matches = LOGS.filter((row) => {
          if (service && row.service !== service) return false;
          const haystack = JSON.stringify(row).toLowerCase();
          return terms.length === 0 || terms.some((t) => haystack.includes(t));
        }).slice(0, limit ?? 20);
        return textResult(matches);
      },
    ),

    tool(
      "get_log",
      "Return the full body of a single log row by its id.",
      { id: z.string().describe("The row id, e.g. log_0005.") },
      async ({ id }) => {
        const row = LOGS.find((r) => r.id === id);
        return textResult(row ?? { error: "not_found", id });
      },
    ),

    tool(
      "trace_logs",
      "Return every event sharing a trace_id, ordered by time — reconstructs one request " +
        "chain across services.",
      { trace_id: z.string().describe("The trace_id to reconstruct, e.g. trc_51y8un.") },
      async ({ trace_id }) => {
        const chain = LOGS.filter((r) => r.trace_id === trace_id).sort((a, b) =>
          a.received_at.localeCompare(b.received_at),
        );
        return textResult(chain);
      },
    ),
  ],
});
