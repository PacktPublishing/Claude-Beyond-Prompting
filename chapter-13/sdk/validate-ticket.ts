/**
 * validate-ticket.ts
 *
 * "From Markdown to Code" (Chapter 12) — the code twin of the Markdown validation step.
 *
 * The chapter builds a tool-backed validation step in Markdown: WORKFLOW.md runs
 * check-required-ticket-fields.ts against the generated ticket, then follows a bounded
 * response rule (Code 12.8). Each "From Markdown to Code" box in the chapter says the SAME
 * boundary is expressed in the Agent SDK by two options:
 *
 *     query({
 *       prompt,
 *       options: {
 *         allowedTools: [...],
 *         permissionMode: "dontAsk",
 *       },
 *     })
 *
 * - allowedTools PRE-APPROVES exactly the tools this step needs — here, reading the generated
 *   ticket and running the validator — so they run without prompting the agentic engineer.
 * - permissionMode: "dontAsk" DENIES everything else outright instead of prompting.
 *
 * Together they enforce, in code, the same boundary the action contract (Table 12.1) states in
 * prose: the listed tools are allowed, all others are blocked. "Moving a filesystem-based skill
 * into an SDK-backed workflow doesn't transfer its access boundary" — the code that starts the
 * run must grant the tools explicitly, which is what this file does.
 *
 * CONSEQUENCE LADDER (Figure 12.1): this run stays at LOCAL EXECUTION. Read + Bash only; no Edit,
 * no external-state tools. The validator observes; it never files the ticket or edits source.
 *
 * The chapter also names PreToolUse / PostToolUse hooks and canUseTool as the finer SDK guardrails:
 * a PreToolUse hook can inspect the Bash command before it runs, a PostToolUse hook can inspect the
 * validator's result. This companion uses the two headline options; the hooks are the next layer.
 *
 * Run:  npm run validate-ticket   (from this chapter-12/sdk/ folder, with ANTHROPIC_API_KEY set)
 */
import { query } from "@anthropic-ai/claude-agent-sdk";

// cwd = the chapter (project) root, one level up from sdk/. That is where the validator, the
// workflow, and artifacts/generated/bug-ticket.md live, so the relative paths in the prompt and
// in Code 12.8 resolve exactly as they do from the CLI.
const PROJECT_ROOT = new URL("..", import.meta.url).pathname;

for await (const message of query({
  // The task IS the workflow's validation step (Code 12.8): run the deterministic check, read the
  // observation, and take only the next PERMITTED action. The model does not re-judge the ticket
  // by reading it — the tool-backed validator, not the model, decides readiness.
  prompt:
    "Run: node workflows/bug-triage-from-evidence/check-required-ticket-fields.ts " +
    "artifacts/generated/bug-ticket.md\n" +
    "If validation passes, report that the ticket is ready for human review. " +
    "If it fails, report the failed rules and the next permitted step exactly as the " +
    "validator states them. Do not edit the ticket or invent evidence.",
  options: {
    cwd: PROJECT_ROOT,
    // THE TWO OPTIONS THAT DO THE WORK. Only the tools this bounded step needs:
    //   Bash — run the validator command (the local-execution action);
    //   Read — read the generated ticket / the validator's output.
    allowedTools: ["Bash", "Read"],
    // Everything else is denied outright, not prompted — the SDK form of "where must the workflow
    // stop for human review" from the action contract. No Edit tool means the model cannot revise
    // the ticket here; revision is the workflow's next, separate, bounded step.
    permissionMode: "dontAsk",
  },
})) {
  // The result is the OBSERVATION the workflow acts on (Code 12.3 / 12.6): the pass/fail block and
  // the next permitted step. Streaming makes the tool-backed step observable before human review.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block) console.log(block.text);
      else if ("name" in block) console.log(`Tool: ${block.name}`);
    }
  } else if (message.type === "result") {
    console.log(`Done: ${message.subtype}`);
  }
}
