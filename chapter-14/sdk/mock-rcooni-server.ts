/**
 * mock-rcooni-server.ts
 *
 * An in-process stand-in for rcooni's MCP server, used by `rcooni-filing.ts` when no real rcooni
 * endpoint is configured. It keeps the Chapter 14 filing example runnable without the Docker stack.
 *
 * It mirrors `mock-kamori-server.ts` exactly — the same in-process `sdk` transport
 * (createSdkMcpServer + tool) — with one crucial difference: rcooni WRITES. Where Kamori's mock
 * serves read-only fixtures, this one accepts a single `create_issue` write into an in-memory array.
 * Because the server is named "rcooni", its tool is exposed to the loop as
 * `mcp__rcooni__create_issue` — the same name as the real Docker server — so `rcooni-filing.ts`
 * grants the identical allowedTools whether it talks to this mock or to http://localhost:3121/mcp.
 *
 * This softens the real external-state properties the consequence rung is about (credentials, rate
 * limits, network failure, irreversible public side effects). It is a local stand-in so the whole
 * workflow runs with no account. See rcooni's README and the Chapter 14 honesty caveat.
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 */
import { createSdkMcpServer, tool } from "@anthropic-ai/claude-agent-sdk";
import { z } from "zod";

type Issue = {
  id: string;
  title: string;
  body: string;
  status: "open";
  idempotency_key: string | null;
  url: string;
  created_at: string;
};

// The mock's entire state: issues filed during this process. Nothing persists across runs — the
// real Docker rcooni uses a mounted volume; the mock deliberately does not.
const ISSUES: Issue[] = [];

function textResult(value: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }] };
}

// The audit-relevant view returned to the caller — the same four fields the real tool returns.
function receipt(issue: Issue) {
  return { id: issue.id, url: issue.url, status: issue.status, created_at: issue.created_at };
}

export const mockRcooniServer = createSdkMcpServer({
  name: "rcooni",
  version: "0.0.0-mock",
  tools: [
    tool(
      "create_issue",
      "WRITE — file exactly one issue into the rcooni tracker and return its id and audit URL. " +
        "Crosses external state: prefer stopping for human approval before calling it, and on retry " +
        "reuse idempotency_key so you never double-file.",
      {
        title: z.string().describe("The issue title — the ticket's level-1 title."),
        body: z.string().describe("The full issue body in Markdown — the validated bug ticket."),
        idempotency_key: z
          .string()
          .optional()
          .describe("Reuse on retry to avoid double-filing; a matching key returns the existing issue."),
      },
      async ({ title, body, idempotency_key }) => {
        const key = idempotency_key ?? null;
        if (key) {
          const existing = ISSUES.find((i) => i.idempotency_key === key);
          if (existing) return textResult(receipt(existing)); // de-dupe: same key, same issue
        }
        const id = `ISSUE-${ISSUES.length + 1}`;
        const issue: Issue = {
          id,
          title,
          body,
          status: "open",
          idempotency_key: key,
          url: `http://localhost:3120/issues/${id}`,
          created_at: new Date().toISOString(),
        };
        ISSUES.push(issue);
        return textResult(receipt(issue));
      },
    ),
  ],
});
