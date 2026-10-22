/**
 * The agent loop (gather -> act -> verify) as a HEADLESS surface — the thing a
 * background agent is built on.
 *
 * CHAPTER 11 LENS: this file is the agentic HARNESS driven from code. "You can switch the
 * foundation model without changing the harness, and change the repository without changing
 * the harness. You can also change how you drive the harness." The CLI and this `query()`
 * call are two ways to drive the SAME harness. Chapter 11's featured SDK example is the
 * sibling file `bug-ticket-from-logs.ts`, which adds `settingSources` + `skills` to load this
 * repository's CLAUDE.md and skills; this file is the loop-only companion carried from Ch9/10.
 *
 * Chapter 10 is about WHERE the loop runs, not the loop itself. The same
 * gather -> act -> verify investigation can happen in a chat window, in an IDE or
 * terminal you supervise, or as a background agent that works while your attention
 * is elsewhere. This file is that last surface made concrete: the SAME loop that
 * Chapter 9 drove interactively, now started from code with no interactive session.
 *
 * "The chat window and the IDE are surfaces you launch and use. A background agent
 *  is different: it is usually a surface you build." (see "Building the surface you
 *  delegate to"). Because the whole loop is a single `query({ prompt, options })`
 *  call, it can be started by a script, a scheduled job, a webhook, or a CI step and
 *  run to completion while no one is watching. The only thing that changes from the
 *  IDE surface is WHO STARTS THE LOOP AND WHO IS PRESENT WHILE IT RUNS — the skills,
 *  CLAUDE.md, and workflows it loads are the same. "You do not write the loop; you
 *  start it."
 *
 * ---------------------------------------------------------------------------
 * DIFFERENCE FROM CHAPTER 9's fix-bug.ts: the executable code is IDENTICAL —
 * same query() call, same prompt, same cwd, same allowedTools, same
 * permissionMode, same message loop. That is deliberate and IS the lesson.
 * Chapter 9 used this file to show the loop as an agent's *behavior* (the code
 * twin of the investigation you traced by hand). Chapter 10 keeps the loop
 * unchanged and re-reads it as one *execution environment* — the headless
 * surface a background agent is built on. Only the COMMENTS and the README/
 * package metadata changed; the loop did not. The takeaway of the chapter is
 * exactly this invariance: the same loop runs in a chat window, an IDE, or a
 * background agent, and the only thing that changes is who starts it and who is
 * present while it runs.
 * ---------------------------------------------------------------------------
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 *
 * Run:  npm run fix-bug   (from this chapter-14/sdk/ folder, with ANTHROPIC_API_KEY set)
 */
import { query } from "@anthropic-ai/claude-agent-sdk";

// SCOPED ACCESS — a background agent "runs at the repository level." Pointing cwd at
// the ToDo Mate app is what gives this surface the repository access an IDE agent has;
// the difference is nobody approves each step as it runs.
// (This file lives at chapter-14/sdk/, the app at chapter-14/todo-mate/.)
const APP_ROOT = new URL("../todo-mate", import.meta.url).pathname;

// THE BACKGROUND SURFACE, MADE OF ONE CALL. This single `query({ prompt, options })`
// runs the entire gather -> act -> verify loop unattended. This is the "seed" the chapter
// points back to: "the agentic loop is a single function call in the Agent SDK ... that is
// exactly what makes background execution buildable."
for await (const message of query({
  // THE DELEGATED TASK — a background agent "performs best when the task has a clear goal
  // and a limited scope." This prompt is a well-defined issue (fix the persistence bug and
  // verify it), which is exactly the kind of bounded work you hand off and review later,
  // rather than the open-ended investigation you would supervise live in the IDE.
  prompt:
    "Review src/store/taskStore.ts for the persistence bug that makes tasks " +
    "disappear after a page refresh. Find the root cause, fix it, then VERIFY the " +
    "fix by exercising the app (build/run it) — do not stop at the code change.",
  options: {
    cwd: APP_ROOT,
    // The tools the loop is allowed to use — one per movement of the loop. A background
    // agent still "investigates the codebase, proposes changes, runs validation steps":
    //   GATHER  — Grep/Glob search the repo (the SDK form of `rg "localStorage" src`);
    //             Read inspects taskStore.ts, following the code path. This is the active
    //             EXPLORATION the chat window cannot do and the IDE/background surfaces can.
    //   ACT     — Edit applies the change directly, the way the IDE surface can act as part
    //             of the investigation rather than only suggesting a change.
    //   VERIFY  — Bash reruns the app at runtime (npm run build / dev), so the agent runs
    //             its own validation steps before returning a result to review.
    allowedTools: ["Read", "Edit", "Glob", "Grep", "Bash"],
    // DELEGATED EXECUTION. acceptEdits auto-approves the edits so the loop turns WITHOUT you
    // approving each step — the defining shift of this chapter: "from active supervision to
    // delegated execution." This is the human-supervision boundary; a real background agent
    // would also stop and return the decision to you when it reaches "the limits of its
    // authority" instead of silently guessing.
    permissionMode: "acceptEdits",
  },
})) {
  // THE REVIEW MODEL SHIFTS. In chat, value appears during the interaction; in the IDE the
  // investigation is visible as it unfolds; with a background agent you "review the outcome"
  // rather than each step. Streaming is here so this companion is watchable, but the real
  // deliverable of a background run is the RESULT below — the surface where your judgment enters.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block)
        console.log(block.text); // Claude's reasoning as it gathers/decides
      else if ("name" in block) console.log(`Tool: ${block.name}`); // a gather/act/verify tool call
    }
  } else if (message.type === "result") {
    // THE RETURNED RESULT — what you review after the work is done, the way a pull request or
    // review package is the primary review surface for delegated work.
    console.log(`Done: ${message.subtype}`);
  }
}
