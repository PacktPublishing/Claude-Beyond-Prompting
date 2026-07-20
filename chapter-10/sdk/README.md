# `chapter-10/sdk/` — Optional TypeScript Companion

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207`.**

This folder is **optional**. Chapter 10 is about **where** the agentic loop runs — a chat window,
an IDE or terminal you supervise, or a **background agent** that works while your attention is
elsewhere. This companion is that last surface made concrete.

- The chapter body compares the three execution environments. The **background agent** is the one
  that is "usually a surface you build": something has to receive the task, run the loop, and return
  a result while no one is watching.
- `fix-bug.ts` is that surface. It runs the **same** gather → act → verify loop from Chapter 9, but
  started from code with **no interactive session** — `query({ prompt, options })` runs the whole
  loop unattended and streams each step back.

The point is not a new API to learn. As the chapter puts it, "the Agent SDK is not a new product to
learn; rather, it's the way to build the background pattern." It loads the same skills, the same
`CLAUDE.md`, and the same workflows whether you drive the session interactively or a script drives it
headless. **The only change is who starts the loop and who is present while it runs.**

The book introduces this track from **Part III**. Safe to ignore until the book points you here.

## Setup

```bash
cd chapter-10/sdk
npm install
export ANTHROPIC_API_KEY=your-api-key   # the SDK reads this from the environment
```

## Run

```bash
npm run fix-bug   # runs the loop, headless, against ../todo-mate/src/store/taskStore.ts
```

`fix-bug.ts` sets `cwd` to `../todo-mate` (this chapter's ToDo Mate app) so the agent reads and
edits `src/store/taskStore.ts` — the same seeded key-mismatch + property-mismatch persistence bug
that "has followed us through the previous chapters." It runs with `permissionMode: "acceptEdits"`
so the loop proceeds unattended (**delegated execution**); the seeded bug must be present for the
loop to have something to fix.

The `allowedTools` map one-to-one onto the movements of the loop, and the inline comments tie each
line to a Chapter 10 concept:

- **Scoped access** — `cwd` gives the surface repository access (like the IDE); the difference is
  that nobody approves each step as it runs.
- **Gather** — `Grep` / `Glob` (the SDK form of `rg "localStorage" src`) and `Read` — the active
  **exploration** the chat window cannot do.
- **Act** — `Edit` applies the change directly, the way the IDE surface acts as part of the
  investigation rather than only suggesting.
- **Verify** — `Bash` reruns the app, so the agent runs its own validation before returning a result.
- **Review model** — the streamed messages are watchable, but the real deliverable is the **returned
  result** you review after the fact, the way a pull request is the review surface for delegated work.

## Obsolescence

The Agent SDK evolves. If an option name or message shape here no longer matches the current SDK,
trust the [current reference](https://code.claude.com/docs/en/agent-sdk/overview) over this code.
The durable skill is reading the reference and mapping the concept — not memorizing this API surface.
