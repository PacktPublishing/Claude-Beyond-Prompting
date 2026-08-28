# Companion note — wiring Kamori into the surrounding skills

> **ℹ️ Info box: from one Kamori skill to a Kamori-aware toolkit**
>
> Chapter 13 gives Kamori a single dedicated entry point — `kamori-debug-error`,
> the one component allowed to query the live log store (read-only). The other
> skills and workflows in this folder were deliberately walled off from it: they
> worked only from *pasted* evidence. This companion note records a small change
> set that lets four of them **benefit from live evidence without breaking that
> boundary** — Kamori is still reached through one skill; the others *compose* it.
>
> **What changed (5 files):**
>
> | File | Change | Why it helps |
> |---|---|---|
> | `workflows/bug-triage-from-evidence/WORKFLOW.md` | Added a `kamori-debug-error` step before ticket-writing; relaxed the boundary from "no live Kamori *yet*" to "read-only, via `kamori-debug-error`". | The ticket now carries observed frequency, scope, and a real `trace_id` chain instead of assumptions. |
> | `.claude/skills/bug-ticket-from-logs/SKILL.md` | Softened "do not query Kamori" into "this skill doesn't query — run `kamori-debug-error` first and pass its investigation in". | Keeps the skill single-purpose while letting it consume live evidence. |
> | `.claude/skills/handoff-summary/SKILL.md` | Added an optional **Current runtime state** section (is the error still firing, and how often, as of now). | A handoff that says "still fires N×/hr since the branch opened" beats one that guesses. |
> | `workflows/release-note/WORKFLOW.md` | Added an optional before/after impact check for bugfix releases (`histogram` / `summarize_errors`). | Lets a release note say a fix *was observed to work*, not just that a diff was merged. |
> | `.claude/skills/acceptance-criteria-builder/SKILL.md` | Added optional **log-verifiable criteria** (e.g. `raw_count > 0`, `mapped_text_missing == 0`). | Turns acceptance criteria into conditions checkable against the log store, not just the UI. |
>
> **The design principle:** don't scatter Kamori access across every skill.
> `kamori-debug-error` remains the single querying component; the others reference
> it. This mirrors how the project keeps every `localStorage` call inside
> `taskStore.ts` — one responsibility, one place.
>
> **The guardrail that survives every edit:** Kamori is **read-only**. No skill
> writes to it, none invents a `trace_id`, count, or timestamp, and none claims a
> root cause — or a verified fix — the returned rows don't support. Live evidence
> is marked as evidence, never as proof.
>
> **Left unchanged on purpose:** `pr-summary`, `commit-message-helper`, and
> `repo-orientation` describe diffs and structure, not runtime behaviour, so they
> stay Kamori-free.
