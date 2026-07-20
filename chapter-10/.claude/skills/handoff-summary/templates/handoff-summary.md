# Handoff: [Project / Feature Name]

**Handing off:** [Name or role of the person handing off, if supplied]
**Picking up:** [Name or role of the receiver, or "Next engineer"]
**Date:** [Date of handoff, if supplied]
**Branch / repo:** [Branch name and repo, if supplied]

---

## Project Context

[2–4 sentences. What is this project or feature for, and why does it exist? Written for someone who was not in the planning meetings. If there is a ticket, design doc, or spec, link it here.]

## Work Completed

[Everything that is done, merged, and verified. Each item should be complete enough that the receiver does not need to touch it. If a PR or commit reference is available, include it.]

- [ ] **[Item]** — [Brief description of what was done and where it lives. PR/commit ref if available.]
- [ ] **[Item]** — …

## Work in Progress

[Everything that has been started but is not finished. For each item, describe how far along it is, where the work lives (branch, file, PR draft), and what remains to be done.]

- **[Item]** — [What has been done so far. What is remaining. Where to find the current state: branch name, file path, draft PR link.]
- **[Item]** — …

## Blocked / Waiting On

[Everything that cannot proceed without an external dependency, a decision, or someone else's action. Name the blocker specifically — who or what is blocking, and what needs to happen to unblock.]

- **[Item]** — Blocked by: [specific person, team, decision, or dependency]. Needs: [what must happen to unblock].
- [If nothing is blocked, write "Nothing currently blocked."]

## Key Files & Entry Points

[The files, directories, services, and documents the receiver should read first. Not a complete list of everything changed — just the essential orientation points.]

| What | Where | Why it matters |
|------|-------|----------------|
| [File or directory] | [Path or link] | [Why this is the right starting point] |
| [Design doc / spec] | [Link] | [What decisions it contains] |
| [Config / env] | [Path] | [What needs to be set up locally] |

## Known Risks & Gotchas

[Things the receiver could break, misunderstand, or step on if not warned. Include anything non-obvious about the codebase, the environment, or the work state.]

- **[Risk or gotcha]:** [What it is and what to do / avoid.]
- [If none identified, write "None identified in the supplied input."]

## Next Steps

[Specific, ordered actions the receiver should take. Each step should be actionable on its own — not "look at the auth code" but "run the migration in `db/migrations/0023_add_session_index.sql` against the staging database before touching the session module."]

1. [First thing to do, and why it comes first]
2. [Second thing]
3. …

## Open Questions

[Unresolved decisions, pending approvals, or things the receiver needs to confirm before proceeding. If an assumption was made during this handoff, list it here.]

- [Question or assumption, e.g., "Not confirmed: does the deployment pipeline need manual approval for the new env var? Check with ops before deploying to staging."]
- [If none, write "None."]
