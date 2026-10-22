# `chapter-14/sdk/workbench/` — the workbench, assembled in code

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207`.**

This folder is **optional**. It is the programmatic payoff of Chapter 14: the code twin of the
Claude Code-native workbench you built and ran in the chapter. The Claude Code path remains the
primary one — this shows the **same architecture assembled with the Agent SDK**, for when you need
to embed the orchestration in application code or drive it from another system.

It is not a second curriculum. The orchestration still lives in Markdown: `workbench.ts` loads this
repository's own `CLAUDE.md`, `.claude/skills/`, and the `persistence-reviewer` subagent through
`settingSources`, exactly as the CLI does. The file only supplies the harness, the two MCP
connections, and the write boundary.

## What `workbench.ts` composes

The single `query({ ... })` runs the same supervised pipeline the chapter runs:

```text
gather (repo + Kamori) → independent review → draft ticket → validate → (human) → file
```

| Piece | Where it comes from | How it is expressed in the SDK |
| --- | --- | --- |
| Orchestration | project `CLAUDE.md` ("Investigating and filing bugs") | `settingSources: ["user", "project"]` |
| Reusable skills (`bug-ticket-from-logs`, …) | `.claude/skills/` | `skills: "all"` |
| Independent review | `.claude/agents/persistence-reviewer.md` | loaded via `settingSources` (read-only subagent) |
| Read-only evidence | Kamori MCP (`:3111`) | `mcpServers.kamori` + `mcp__kamori__*` in `allowedTools` |
| The single external write | rcooni MCP (`:3121`), `create_issue` | `mcpServers.rcooni`, **not** in `allowedTools` |
| Deterministic validator | `workflows/bug-triage-from-evidence/check-required-ticket-fields.ts` | rerun inside the `PreToolUse` hook |

## The two-layer write boundary (the teaching centerpiece)

`mcp__rcooni__create_issue` is deliberately **absent** from `allowedTools`, so it is never
auto-allowed. It falls through to two gates, in order, and **neither is `dontAsk`**:

1. **`hooks.PreToolUse`** — the deterministic invariant. Reruns the Chapter 12 validator on the
   ticket body and **denies** the write unless it passes. Not a judgment call.
2. **`canUseTool`** — human judgment. Once the invariant holds, a person approves *this* filing,
   *now*. The per-run `idempotency_key` is stamped here on approval, so a retry within a run dedupes
   to one issue while a fresh run files a new one.

This is the SDK form of the CLI's `PreToolUse` hook (`.claude/settings.json` +
`.claude/hooks/validate-rcooni-ticket.ts`) plus the interactive approval prompt.

## Run it

From the parent `chapter-14/sdk/` folder (which holds the installed dependencies), with
`ANTHROPIC_API_KEY` set:

```bash
npx tsx workbench/workbench.ts
```

Options (all optional):

```bash
export KAMORI_MCP_URL=http://localhost:3111/mcp   # KAMORI_MCP_TOKEN for auth
export RCOONI_MCP_URL=http://localhost:3121/mcp   # RCOONI_MCP_TOKEN for auth
export RCOONI_AUTO_APPROVE=1                       # approve the write without an interactive prompt
```

By default the composition uses the in-process mocks (`../mock-kamori-server.ts`,
`../mock-rcooni-server.ts`), so the shape runs offline. Set `KAMORI_MCP_URL` and `RCOONI_MCP_URL`
(above) to use the Docker stack instead. As the
chapter's honesty caveat notes, a local stand-in is still an *external* MCP server from the host's
point of view — process locality does not change the client/server roles or the boundary.

## Files

- `workbench.ts` — the code twin of the whole workbench (the composition above).
- `README.md` — this file.
