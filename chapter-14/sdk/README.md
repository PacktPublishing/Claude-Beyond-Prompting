# `chapter-14/sdk/` — Optional TypeScript Companion

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207` (July 2026).**

This folder is **optional**. Chapter 14 assembles the accumulated capabilities into one supervised
**workbench**. Its new "From Markdown to Code" piece is the workbench's single **external-state**
action: filing a validated ticket into the write-capable **rcooni** tracker behind a two-layer
approval boundary. The CLI expresses that boundary with a `PreToolUse` hook (`.claude/settings.json`
+ `.claude/hooks/validate-rcooni-ticket.ts`) plus the interactive approval prompt; the Agent SDK
expresses the **same** boundary with two options — and neither may be `dontAsk`.

This `sdk/` track holds the Chapter 14 twin plus the four files carried forward:

| File | Chapter twin | What it shows |
| --- | --- | --- |
| `rcooni-filing.ts` | The gated external write (Code 14.x / the `PreToolUse` hook + approval) | The workbench's **single write**: `mcpServers` connects the write-capable rcooni server, but `create_issue` is gated by two SDK options — a `PreToolUse` hook (Layer 1) and `canUseTool` (Layer 2) — and a per-run `idempotency_key`. |
| `kamori-investigation.ts` | The connected investigation (carried from Ch13) | The harness **crossing a system boundary**: `mcpServers` wires the Kamori log store into GATHER, correlating live runtime evidence with the repository into a supported finding. |
| `validate-ticket.ts` | "From Markdown to Code" (Ch12: `allowedTools` + `permissionMode: "dontAsk"`) | The tool-backed **validation** step under a pre-approved, everything-else-denied boundary. |
| `bug-ticket-from-logs.ts` | The `query({...})` snippet + the `bug-ticket-from-logs` skill (Ch11) | The harness **loading this repository's control plane**: `settingSources` + `skills: "all"`. |
| `fix-bug.ts` | The gather → act → verify loop (Ch9/10) | The **same harness** driving the loop against the ToDo Mate app. |

The two mock servers (`mock-rcooni-server.ts`, `mock-kamori-server.ts`) keep the connected files
runnable offline. The `workbench/` subfolder assembles all of the above into the **whole** pipeline
in one `query({ ... })` — see its own [`workbench/README.md`](./workbench/README.md).

## The two options that gate the write (`rcooni-filing.ts`)

```ts
query({
  prompt, // "Read the validated ticket and file it into rcooni with create_issue…"
  options: {
    mcpServers: { rcooni },           // connect the write-capable server (one option, like Kamori)
    allowedTools: ["Read"],           // pre-approve ONLY reading the ticket — NOT the write
    permissionMode: "default",        // the unlisted write is not auto-allowed; it reaches the gate
    hooks: {
      PreToolUse: [{                  // LAYER 1 — the deterministic invariant
        matcher: "mcp__rcooni__create_issue",
        hooks: [/* run the Chapter 12 validator; deny the write unless the ticket passes */],
      }],
    },
    canUseTool: async (toolName, toolInput) => {
      // LAYER 2 — human judgment. Only reached once the invariant holds.
      // On approval, stamp the per-run idempotency_key so retries dedupe to one ticket.
    },
  },
});
```

- **`mcpServers: { rcooni }`** is the whole connection — the same one option as the Kamori
  connection, but this server **writes**. The SDK manages the MCP client inside the host; rcooni
  keeps running as an external service with its own state.
- **`mcp__rcooni__create_issue` is deliberately absent from `allowedTools`.** `allowedTools`
  auto-allows (skips the prompt); listing the write would collapse the two layers into one. Only
  `Read` is pre-approved, so the write falls through to the hook and then `canUseTool`.
- **Layer 1 — `hooks.PreToolUse`** reruns the canonical Chapter 12 validator
  (`workflows/bug-triage-from-evidence/check-required-ticket-fields.ts`) on the ticket body and
  **denies** the write unless it passes. Mechanical eligibility, not approval.
- **Layer 2 — `canUseTool`** stops and asks a person before the write runs. On approval it stamps a
  code-generated per-run `idempotency_key` (a UUID) onto the write, so every attempt in one run
  dedupes to a single ticket while a fresh run files a new one. The key is generated in code — not
  by the model — because a stable-across-retry identifier is exactly what a model can't reliably
  produce.
- **`permissionMode: "default"`, never `"dontAsk"`.** `dontAsk` is for the read-only Kamori path
  (connection is not consequence); this external write is the deliberate opposite end of the
  consequence ladder.

By default `TICKET_PATH` points at a **valid** ticket (`artifacts/generated/bug-ticket-filed.md`),
so the script demonstrates the happy path: hook passes → human approves → filed → audit URL. Point
it at the deliberately-failing `artifacts/generated/bug-ticket.md` to watch Layer 1 deny the write
before it ever reaches a human.

### Local or remote is deployment, not architecture

By default `rcooni-filing.ts` uses the **in-process mock** in `mock-rcooni-server.ts`, so the
filing shape runs offline. Set `RCOONI_MCP_URL=http://localhost:3121/mcp` (the endpoint the project
declares in `todo-mate/.mcp.json`) to use the local Dockerized rcooni, or point it at a shared server
(with `RCOONI_MCP_TOKEN` for bearer auth). The option shape is identical either way, and the
`create_issue` tool keeps its name. `kamori-investigation.ts` works the same way with `KAMORI_MCP_URL`.

`mock-rcooni-server.ts` uses the SDK's in-process **`sdk`** transport (`createSdkMcpServer` +
`tool`) and, unlike the read-only Kamori mock, **accepts a write**: a single `create_issue` into an
in-memory array that returns `{ id, url, status, created_at }` (e.g.
`http://localhost:3120/issues/ISSUE-1`). It honours `idempotency_key` (a matching key returns the
existing issue). A local mock softens the real external-state properties the consequence rung is
about — credentials, rate limits, network failure, irreversible public side effects — so name them
even though the mock doesn't enforce them (the Chapter 14 honesty caveat).

## Setup

```bash
cd chapter-14/sdk
npm install
export ANTHROPIC_API_KEY=your-api-key   # the SDK reads this from the environment

# Optional — talk to a real rcooni / Kamori instead of the in-process mocks:
# export RCOONI_MCP_URL=http://localhost:3121/mcp
# export RCOONI_MCP_TOKEN=your-token      # only if the deployment requires auth
# export KAMORI_MCP_URL=http://localhost:3111/mcp
# export KAMORI_MCP_TOKEN=your-token
# export RCOONI_AUTO_APPROVE=1            # approve the write without an interactive prompt (demos/CI)
```

## Run

```bash
npm run rcooni-filing          # file a validated ticket into rcooni behind the two-layer gate
npm run kamori-investigation   # connected investigation: repo + Kamori evidence -> supported finding
npm run validate-ticket        # runs the deterministic validator under a bounded tool set
npm run bug-ticket             # loads this repo's CLAUDE.md + skills, drafts a bug ticket (read-only)
npm run fix-bug                # drives the gather -> act -> verify loop against ../todo-mate
```

For the whole pipeline assembled in one call (gather → review → draft → validate → human → file),
see `workbench/workbench.ts` and its README. The inline comments in each file label every line with
the Chapter 14 concept it reflects (the two-layer write boundary, reach vs consequence,
idempotency, local vs remote deployment, reused project settings and skills).

## Obsolescence

The Agent SDK evolves. If an option name or message shape here no longer matches the current SDK,
trust the [current reference](https://code.claude.com/docs/en/agent-sdk/overview) over this code.
The durable skill is reading the reference and mapping the concept — not memorizing this API surface.
