# `chapter-12/sdk/` — Optional TypeScript Companion

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207` (July 2026).**

This folder is **optional**. Chapter 12 is about **tool-backed workflows**: turning an AI response
into a bounded, validated action. Its "From Markdown to Code" boxes show that the same boundary the
Markdown workflow states in prose — *these tools are allowed, everything else stops* — is expressed in
the Agent SDK by `allowedTools` and `permissionMode`.

This `sdk/` track holds three files:

| File | Chapter twin | What it shows |
| --- | --- | --- |
| `validate-ticket.ts` | "From Markdown to Code" (the `allowedTools` + `permissionMode: "dontAsk"` snippet) + the validation step (Code 12.8) | The tool-backed **validation** step driven from code: run the deterministic validator under a pre-approved, everything-else-denied tool boundary — the SDK form of the action contract (Table 12.1). |
| `bug-ticket-from-logs.ts` | The `query({...})` snippet + the `bug-ticket-from-logs` skill (carried from Ch11) | The harness **loading this repository's control plane**: `settingSources` loads your `CLAUDE.md` / skills, `skills: "all"` enables the skill you already wrote. |
| `fix-bug.ts` | The gather → act → verify loop (carried from Ch9/10) | The **same harness** driving the loop against the ToDo Mate app. |

## The two options that do the work (`validate-ticket.ts`)

```ts
query({
  prompt,
  options: {
    permissionMode: "dontAsk",        // deny everything else outright, do not prompt
    allowedTools: [
      "Read",                         // read the ticket and the validator's output
      "Bash(node workflows/bug-triage-from-evidence/check-required-ticket-fields.ts *)", // scoped to the validator
    ],
    disallowedTools: ["Write", "Edit", "WebFetch", "WebSearch", "Agent"], // remove state-changing + external-reach tools
  },
});
```

- **`allowedTools`** pre-approves exactly the calls the validation step needs: `Read` to read the
  ticket and its output, and a `Bash` rule **scoped to the exact validator command** so only
  `check-required-ticket-fields.ts` runs — a bare `Bash` entry would pre-approve every shell command.
  Listed calls run without prompting the agentic engineer.
- **`permissionMode: "dontAsk"`** denies anything else that would otherwise prompt, and
  **`disallowedTools`** removes the state-changing and external-reach tools outright. The model
  cannot revise the ticket here; revision is the workflow's next, separate, bounded step.

Together these enforce, in code, the boundary the **action contract** (Table 12.1) states in prose.
As the chapter notes, moving a filesystem-based skill into an SDK run does **not** transfer its access
boundary — the code that starts the run must grant the tools explicitly. The finer guardrails the
chapter names — **PreToolUse / PostToolUse hooks** and **`canUseTool`** — are the next layer: a
PreToolUse hook can inspect the `Bash` command before it runs; a PostToolUse hook can inspect the
validator's result.

## The control-plane loader (`bug-ticket-from-logs.ts`)

```ts
query({
  prompt: "Turn these logs into a bug ticket",
  options: {
    settingSources: ["user", "project"], // load your CLAUDE.md, skills, hooks
    skills: "all",                        // enable the skills you already wrote
    allowedTools: ["Read"],
  },
});
```

`settingSources: ["project"]` reads `CLAUDE.md` / `.claude/skills/` from `cwd` — the exact files the
CLI reads when you `cd` into the project and run `claude`. **`cwd` = the project root, not the app.**
The control-plane files live at the **chapter root** (`chapter-12/CLAUDE.md`,
`chapter-12/.claude/skills/`); the ToDo Mate app lives one level down in `todo-mate/`. So
`bug-ticket-from-logs.ts` and `validate-ticket.ts` set `cwd` to `..` (the chapter root), while
`fix-bug.ts` sets `cwd` to `../todo-mate` because it operates **on the app**.

## Setup

```bash
cd chapter-12/sdk
npm install
export ANTHROPIC_API_KEY=your-api-key   # the SDK reads this from the environment
```

## Run

```bash
npm run validate-ticket   # runs the deterministic validator under a bounded tool set (read-only + Bash)
npm run bug-ticket        # loads this repo's CLAUDE.md + skills, drafts a bug ticket (read-only)
npm run fix-bug           # drives the gather -> act -> verify loop against ../todo-mate
```

The validator itself (`workflows/bug-triage-from-evidence/check-required-ticket-fields.ts`) is a plain
Node script — `npm run validate-ticket` shows the *same* deterministic check running as a tool-backed
step inside an agent run. The inline comments in each file label each line with the Chapter 12 concept
it reflects (action contract, consequence ladder, output contract, observation, human boundary).

## Obsolescence

The Agent SDK evolves. If an option name or message shape here no longer matches the current SDK,
trust the [current reference](https://code.claude.com/docs/en/agent-sdk/overview) over this code.
The durable skill is reading the reference and mapping the concept — not memorizing this API surface.
