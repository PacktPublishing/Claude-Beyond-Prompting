# Chapter 12: From Response to Action — Designing Tool-Backed Workflows

## Folder: `chapter-12`

## What's in this folder

This chapter turns an AI **response** into a **tool-backed action**. It picks up where the
`bug-ticket-from-logs` skill's responsibility ends: the skill turns supplied evidence into a
structured ticket, and the surrounding workflow must then decide whether that ticket is
*ready to move forward*. The chapter's central question:

> **How can a workflow determine whether an artifact is ready to move forward?**

The answer the chapter builds is a **tool-backed validation step**: a small, deterministic
validator that checks the generated ticket against a written **output contract** and returns a
bounded pass/fail observation the workflow can act on. The skill keeps the judgment; the
contract defines the standard; the validator checks the repeated structural rules; the workflow
manages revision and handoff; the human reviews meaning.

The chapter extends the **`bug-triage-from-evidence`** workflow and applies the identical
pattern to the **`release-note`** workflow ("the artifact differs; the pattern remains the
same").

The reader should have completed Chapters 1–11 before working through this chapter.

## The new assets (built this chapter)

| Asset | Chapter twin | Role |
| --- | --- | --- |
| `workflows/bug-triage-from-evidence/output-contract.md` | **Code 12.4** (1:1) | The written standard — what a ticket must contain to be "valid enough". |
| `workflows/bug-triage-from-evidence/check-required-ticket-fields.ts` | Table 12.1 (action contract) + Code 12.3 / 12.6 (observation) | The deterministic validator. Reads one ticket, checks the contract's rules, returns pass/fail. Does **not** load the contract at runtime — the contract documents the standard, the code enforces it. |
| `workflows/bug-triage-from-evidence/WORKFLOW.md` → **Validate the generated ticket** | **Code 12.8** (1:1) | The bounded response rule: pass → human review; one evidence-based revision on failure; stop-and-ask on a second failure. |
| `artifacts/generated/bug-ticket.md` | **Code 12.1** (1:1) | The generated, not-yet-ready ticket the validator is run against (empty Evidence, placeholder Expected behavior). |
| `workflows/release-note/{output-contract.md, check-required-release-note-fields.ts}` + WORKFLOW.md step | validate-release-notes example | The same pattern applied to a second artifact (`artifacts/generated/pr-summary.md`). |
| `sdk/validate-ticket.ts` | "From Markdown to Code" (`allowedTools` + `permissionMode: "dontAsk"`) | The SDK twin of the validation step: run the validator under a pre-approved, everything-else-denied tool boundary. |
| `code-listings/code-12.1.md … code-12.11.md` | Code 12.1–12.11 | The chapter's listings, verbatim (source of truth). |

## How to run

### The validator (the chapter's featured command)

From this folder (`chapter-12/`):

```
node workflows/bug-triage-from-evidence/check-required-ticket-fields.ts artifacts/generated/bug-ticket.md
```

Against the generated ticket (Code 12.1), this prints the observation from **Code 12.6** to
stdout and exits non-zero:

```
Ticket validation failed.

Missing required content:
- Evidence: no log excerpt provided
- Expected behavior: contains the disallowed placeholder “The application should work normally.”

Next permitted step:
Revise the ticket using the available evidence.
```

Structured, detailed diagnostics are emitted separately in **Kamori** format
(`service` / `level` / `message` / `details`) on **stderr**, so stdout carries only the
contract result the workflow reads. The release-note parallel runs the same way:

```
node workflows/release-note/check-required-release-note-fields.ts artifacts/generated/pr-summary.md
```

> **Runtime note.** The validators are TypeScript run directly with `node` (native type
> stripping, Node ≥ 22.6 / verified on Node 24). They use only type annotations — no enums,
> namespaces, or other features type stripping can't erase.

### The playground

```
docker compose up --build   # from chapter-12/todo-mate/ or via the app's compose file
```

Then open ToDo Mate at http://localhost:5173. When you run Claude Code from `chapter-12/`, the
harness loads `chapter-12/CLAUDE.md` and `chapter-12/.claude/` before any prompt.

## The four concepts the code reflects

1. **The action contract (Table 12.1).** Each validator's header states its five rows —
   input, allowed effect, observation, failure behavior, human boundary — and the code holds
   to them: it only reads, only observes, never files or edits.
2. **The consequence ladder (Figure 12.1).** The validator sits at **local execution** (level
   2): it runs a bounded command and produces an observation without changing the project or
   any external system, so it needs no approval to run and is safe to run repeatedly.
3. **The output contract (Code 12.4).** `output-contract.md` is the readable standard; the
   validator is its code twin. "Valid enough" is deliberately narrow — the validator checks
   **readiness, not truth**.
4. **Division of responsibility (Table 12.2, Code 12.7).** Repeated structural checks do **not**
   belong in the skill (Code 12.7 shows why piling them into `SKILL.md` fails). The skill keeps
   judgment; the contract, the tool, and the workflow carry the rest.

## Companion SDK — "From Markdown to Code"

`sdk/` gains **`validate-ticket.ts`** (new): the validation step driven from code. `allowedTools:
["Bash", "Read"]` pre-approves exactly the tools the step needs; `permissionMode: "dontAsk"`
denies everything else outright. Together they enforce, in code, the boundary the action
contract states in prose. The chapter's finer guardrails — PreToolUse / PostToolUse hooks and
`canUseTool` — are named in comments as the next layer. Run with `npm run validate-ticket` from
`chapter-12/sdk/`. See `sdk/README.md`.

`bug-ticket-from-logs.ts` (carried from Ch11) and `fix-bug.ts` (carried from Ch9/10) remain as
provenance companions; their headers keep their original chapter labels because they explain the
concepts those files were built for.

## Carried forward (so the two workflows actually run)

- `.claude/skills/` — the skills the two in-scope workflows require:
  `bug-ticket-from-logs`, `repo-orientation`, `acceptance-criteria-builder`, `handoff-summary`
  (bug triage) and `pr-summary`, `commit-message-helper` (release note). This is the
  "a workflow needs all the skills it invokes" rule applied: the chapter names only the workflow
  and the `bug-ticket-from-logs` skill, but the workflow calls four skills, so all four ship.
- `workflows/bug-triage-from-evidence/` and `workflows/release-note/` — the full packages
  (README, tests, maintenance, review), carried from Chapter 11 and extended with the new
  validation assets.
- `todo-mate/` — the whole app, the playground the tickets and logs describe (version →
  `v1.0.0-chapter-12`; seeded persistence bug and Kamori logging unchanged).
- `CLAUDE.md` — ToDo Mate's operating contract, carried unchanged; it governs the session the
  validator is run from.

## Scope decision (deliberate)

Chapter 12 ships **only the two workflows the chapter uses** (`bug-triage-from-evidence`,
`release-note`) and the skills they require — matching the author's partial scaffold for this
chapter. The other six workflow packages and the skills none of these two invoke are **not**
carried, because the chapter neither uses nor discusses them. If a full cumulative snapshot is
wanted instead, they can be transferred from `chapter-11/` unchanged.

## Not created (out of scope for this chapter)

Live Kamori queries, MCP tools, and any external-state action (level 4 on the consequence
ladder) are explicitly deferred to **Chapter 13**. This chapter's workflow "remains local": it
works with supplied evidence and repository artifacts and takes no action outside the local
environment.
