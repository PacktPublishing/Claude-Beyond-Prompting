/**
 * The agent loop (gather -> act -> verify), driven from code.
 *
 * This file is the code twin of the "From Markdown to Code" section of Chapter 9.
 * The chapter traces the gather -> act -> verify loop BY HAND against the seeded
 * persistence bug in src/store/taskStore.ts. Here the SAME loop runs from code:
 * one loop, two ways to drive it (Claude Code in the terminal vs. the Agent SDK).
 *
 * The whole point of the chapter: an agent is defined by its BEHAVIOR during
 * execution, not by a file on disk. `query()` runs the entire loop for you and
 * streams each step back — you do not implement the tool loop yourself.
 * "You do not write the loop; you start it."
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 *
 * Run:  npm run fix-bug   (from this chapter-9/sdk/ folder, with ANTHROPIC_API_KEY set)
 */
import { query } from "@anthropic-ai/claude-agent-sdk";

// GATHER — "repository as an evidence source": point the loop at the ToDo Mate app
// so it can read src/store/taskStore.ts. "The code defines how the application behaves."
// (This file lives at chapter-9/sdk/, the app at chapter-9/todo-mate/.)
const APP_ROOT = new URL("../todo-mate", import.meta.url).pathname;

// THE AGENTIC LOOP ITSELF. This single `query({ prompt, options })` call runs
// gather -> act -> verify and streams each pass back. You start the loop; you do not write it.
for await (const message of query({
  // THE WEAK BUG REPORT — the loop's starting input, mirroring the chapter's
  // "The app sometimes doesn't save my tasks." It is a symptom, not a stable input:
  // the agent must investigate to turn it into a testable hypothesis and a fix.
  prompt:
    "Review src/store/taskStore.ts for the persistence bug that makes tasks " +
    "disappear after a page refresh. Find the root cause, fix it, then VERIFY the " +
    "fix by exercising the app (build/run it) — do not stop at the code change.",
  options: {
    cwd: APP_ROOT,
    // The tools the loop is allowed to use — one per movement of the loop:
    //   GATHER  — Grep/Glob are the SDK equivalent of Code 9.1's `rg "localStorage" src`;
    //             Read inspects taskStore.ts (Code 9.2), following the code path.
    //   ACT     — Edit applies the smallest change (Code 9.4, then Code 9.6).
    //   VERIFY  — Bash reruns the app at runtime (npm run build / dev), so verification
    //             happens INSIDE the loop, exactly as the chapter argues — not a code-only
    //             check afterward. This is why Bash is granted here.
    allowedTools: ["Read", "Edit", "Glob", "Grep", "Bash"],
    // "The agent owns the experiment": it decides and acts unattended. acceptEdits
    // auto-approves the file edits so the loop can turn without you approving each step
    // (this is also where you set the human-supervision boundary).
    permissionMode: "acceptEdits",
  },
})) {
  // REPETITION AS PROGRESS / VERIFICATION IN THE OPEN. Streaming each message lets you
  // WATCH the loop turn — the searches (gather), the edits (act), the reruns (verify) —
  // instead of receiving one opaque answer.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block)
        console.log(block.text); // Claude's reasoning as it gathers/decides
      else if ("name" in block) console.log(`Tool: ${block.name}`); // a gather/act/verify tool call
    }
  } else if (message.type === "result") {
    // CLOSING THE LOOP — the investigation has enough confidence to conclude.
    console.log(`Done: ${message.subtype}`);
  }
}
