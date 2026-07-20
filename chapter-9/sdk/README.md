# `chapter-9/sdk/` — Optional TypeScript Companion

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207`.**

This folder is **optional**. It is the code twin of the investigation the chapter traces by hand.

- The chapter body walks the **gather → act → verify** loop manually against the seeded
  persistence bug in `../todo-mate/src/store/taskStore.ts`.
- `fix-bug.ts` drives that **same** loop from code: `query({ prompt, options })` runs the whole
  loop for you and streams each step (searches, edits, reruns) back as it happens.

The book introduces this track from **Part III**. If you open it now, you are seeing the code
version of the loop you just followed in prose — you do not need it yet. Safe to ignore until
the book points you here.

## Setup

```bash
cd chapter-9/sdk
npm install
export ANTHROPIC_API_KEY=your-api-key   # the SDK reads this from the environment
```

## Run

```bash
npm run fix-bug   # runs the Ch. 9 loop against ../todo-mate/src/store/taskStore.ts
```

`fix-bug.ts` sets `cwd` to `../todo-mate` (this chapter's ToDo Mate app) so the agent reads and
edits `src/store/taskStore.ts` — the seeded key-mismatch + property-mismatch bug. It runs with
`permissionMode: "acceptEdits"` so the loop proceeds unattended; the seeded bug must be present
for the loop to have something to fix.

The `allowedTools` map one-to-one onto the movements of the loop, so the code reads as the
chapter reads:

- **Gather** — `Grep` / `Glob` (the SDK form of Code 9.1's `rg "localStorage" src`) and `Read`
  (inspecting `taskStore.ts`, Code 9.2).
- **Act** — `Edit` (the smallest change, Code 9.4 then Code 9.6).
- **Verify** — `Bash` reruns the app at runtime (build/run), so verification happens **inside**
  the loop the way the chapter argues, not as a code-only check afterward.

The inline comments in `fix-bug.ts` label each line with the concept it reflects.

## Obsolescence

The Agent SDK evolves. If an option name or message shape here no longer matches the current SDK,
trust the [current reference](https://code.claude.com/docs/en/agent-sdk/overview) over this code.
The durable skill is reading the reference and mapping the concept — not memorizing this API surface.
