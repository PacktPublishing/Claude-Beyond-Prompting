/**
 * "From Markdown to Code" (Chapter 11) — the code twin of the CLAUDE.md + skill you built.
 *
 * The chapter's argument: CLAUDE.md and a SKILL.md are FILESYSTEM ARTIFACTS, so nothing
 * about them is specific to the terminal. "When the Agent SDK loads a project with
 * settingSources, it reads this CLAUDE.md, the .claude/rules, the project's skills, and its
 * hooks: the same files, from the same locations, that the CLI reads." This file is that
 * claim made runnable — the SAME harness (the agentic harness of Figure 11.2), driven from
 * code instead of the CLI.
 *
 * You do NOT re-register or port the skill. The `bug-ticket-from-logs` skill you wrote in
 * Part II runs unchanged here because the SDK loads `.claude/skills/SKILL.md` from disk.
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 *
 * Run:  npm run bug-ticket   (from this chapter-12/sdk/ folder, with ANTHROPIC_API_KEY set)
 */
import { query } from "@anthropic-ai/claude-agent-sdk";

// THE PROJECT ROOT is the control plane's home: chapter-12/ holds the operating contract
// (CLAUDE.md) and the reusable capabilities (.claude/skills/). Pointing cwd here is what lets
// settingSources: ["project"] find and load them — the same files the CLI loads when you
// `cd chapter-12 && claude`. (The app itself lives one level down, in todo-mate/.)
const PROJECT_ROOT = new URL("..", import.meta.url).pathname;

// THE HARNESS, DRIVEN FROM CODE. This single `query({ prompt, options })` runs the same
// gather -> act -> verify loop the CLI runs; only who starts it differs.
for await (const message of query({
  // The task. The `bug-ticket-from-logs` skill turns supplied log evidence into a structured
  // ticket. In practice you append the log lines to this prompt, or let the Read tool below
  // pick them up from a file — the skill supplies the METHOD, you supply the evidence.
  prompt: "Turn these logs into a bug ticket",
  options: {
    // cwd is the "project" settingSources loads from — the repository root with CLAUDE.md + .claude/.
    cwd: PROJECT_ROOT,
    // THE TWO OPTIONS THAT DO THE WORK (Chapter 11, "From Markdown to Code"):
    settingSources: ["user", "project"], // load your CLAUDE.md, skills, hooks
    skills: "all",                        // enable the skills you already wrote
    // BEHAVIOR CONFIGURATION / PERMISSIONS (control plane): the model may PROPOSE actions, but
    // the harness decides what can run. Read-only is all a bug-ticket draft needs — no edits,
    // no commands. This is the permission boundary turned into an operating limit.
    allowedTools: ["Read"],
  },
})) {
  // RESULT SYNTHESIS / SUPERVISION. Streaming each step is how the harness makes the work
  // observable (the traces the chapter says "make the architecture visible"): what was read,
  // what the skill produced, where you would review it.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block) console.log(block.text); // the drafted ticket / the model's reasoning
      else if ("name" in block) console.log(`Tool: ${block.name}`); // a gather/act tool call
    }
  } else if (message.type === "result") {
    console.log(`Done: ${message.subtype}`); // the handoff you review
  }
}
