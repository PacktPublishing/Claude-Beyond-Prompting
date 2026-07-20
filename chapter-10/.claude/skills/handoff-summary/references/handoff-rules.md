# Handoff Rules

Use this file to decide how to classify work by state, what belongs in Known Risks vs Open Questions, how to write Next Steps that are actually actionable, and what should remain an open question rather than an assumed detail.

---

## Classifying work by state

Every work item belongs in exactly one of three states. Do not hedge — if the state is unclear from the input, make the classification explicit and flag it as an assumption in Open Questions.

| State | Definition | Test |
|-------|-----------|------|
| **Completed** | Done, merged (or shipped), and verified. The receiver does not need to touch this work. | Is it in the main branch or deployed? If yes: Completed. |
| **In Progress** | Started but not finished. Code exists but is not in its final merged state. | Is there a branch, a draft PR, or uncommitted work? If yes: In Progress. |
| **Blocked / Waiting** | Cannot proceed without an external action. The work is not stalled because of the handoff author — it is waiting on a person, a team, a decision, or a dependency. | Is there something outside the author's control stopping this? If yes: Blocked. |

**Avoid the trap of cleaning up the state.** A handoff document that makes "In Progress" work look "Completed" is dangerous — the receiver will not know what still needs to be done. An honest snapshot of incomplete work is always more useful than a polished-up fiction.

---

## What belongs in Known Risks vs Open Questions

Both sections flag things the receiver needs to know before acting. The distinction is:

| Section | Use for |
|---------|---------|
| **Known Risks & Gotchas** | Things that could go wrong if the receiver acts without knowing them. Static facts about the codebase or environment. "If you run the migration twice it will corrupt the index." |
| **Open Questions** | Things that need a decision or confirmation before the work can proceed. Pending, not static. "We don't know yet whether the new endpoint needs auth — waiting on security review." |

If a risk has a known resolution ("don't run the migration twice; it is idempotent after the first run"), it is a gotcha. If the resolution is unknown or depends on someone else, it is an open question.

---

## Writing actionable next steps

A next step is actionable when the receiver can start it without asking a follow-up question.

| Weak | Actionable |
|------|-----------|
| "Look at the auth code." | "Read `src/auth/session.ts` — the session expiry logic was changed and the tests do not yet cover the edge case where the token is missing." |
| "Continue the work on the payments page." | "The payments page draft is on `feature/payments-v2`. The cart summary renders correctly; the payment form is wired up but the submit handler at `handlePaymentSubmit()` is not yet connected to the API." |
| "Deal with the design feedback." | "Figma comments on the dashboard redesign (link: …) are unresolved. The three layout comments from the design review on 2025-04-12 need a response before the component is finalised." |
| "Ask Tom about the database." | "The database migration in `db/migrations/0024_add_index.sql` needs to be reviewed by Tom (DBA) before it runs in production. It acquires a table lock on `orders` — confirm the maintenance window with ops first." |

Order next steps by dependency: if step 2 cannot start until step 1 is done, say so. If steps are independent, note that they can be done in parallel.

---

## Writing the Key Files & Entry Points table

The purpose of this section is to save the receiver from a cold-start search. It is not a list of every file that was changed — it is the set of files a new person needs to read first to understand where they are.

Typical entries:

| Category | When to include |
|----------|----------------|
| Entry point / main file | Always — where does the feature start executing? |
| Config / env file | When local setup is required or non-obvious |
| Key data model | When the data structure is central to understanding the work |
| Migration file | When a database migration exists and has specific run instructions |
| Design doc / spec | When decisions were recorded outside the codebase |
| Draft PR or branch | When in-progress work lives in a specific branch |
| Related ticket | When the ticket contains context not in the code |

Do not include files that are self-explanatory from their name and location, or files that are implementation details the receiver does not need to understand to pick up the work.

---

## Handling freeform brain-dump input

When the supplied input is unstructured ("here's where I am, X is done, Y is still broken, Z is waiting on design"), process it in two passes before filling the template:

**Pass 1 — classify:**
Read through the input and label each item as Completed, In Progress, or Blocked. Where the state is genuinely ambiguous, mark it In Progress and add an Open Question: "Assumed [item] is In Progress — confirm state."

**Pass 2 — extract details:**
For each In Progress or Blocked item, identify what is known (what has been done, where the code is) and what is unknown (what remains, who is blocking). Separate these cleanly when filling the template.

Do not try to fill in gaps by inferring from commit history or file names — only use what the person provided. Missing detail should become Open Questions.

---

## Common traps

**Making in-progress look done.** If the diff shows a branch with uncommitted changes or a draft PR, classify as In Progress, not Completed — even if most of the work is there.

**Omitting the gotcha.** The most valuable thing in a handoff is often the warning. If the handoff author mentioned something obliquely ("oh by the way the tests are failing because of a env var issue on CI") — that belongs in Known Risks, not left out because it seems minor.

**Writing vague next steps.** "Continue working on feature X" is not a next step. Every next step should specify what to do, where to find the relevant code, and whether there are any preconditions.

**Removing open questions to look tidy.** An unresolved question that the receiver discovers themselves — after they have already made a wrong assumption — is far more costly than an honest "I don't know" in the handoff document.
