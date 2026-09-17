/**
 * workbench.ts
 *
 * "From Markdown to Code" (Chapter 14) — the code twin of the WHOLE workbench.
 *
 * The individual "From Markdown to Code" files each mirror one piece: kamori-investigation.ts
 * (connected evidence), validate-ticket.ts (deterministic validation), bug-ticket-from-logs.ts
 * (the project's CLAUDE.md + skills), rcooni-filing.ts (the gated external write). This file
 * assembles them into the SAME composition the chapter runs at the CLI — one supervised pipeline:
 *
 *     gather evidence (repo + Kamori) -> independent review -> draft ticket -> validate -> (human) -> file
 *
 * The point is NOT a second curriculum. It is to show that the Chapter 14 workbench is a
 * configuration, not a terminal feature: the same CLAUDE.md pipeline, the same reusable skills, the
 * same `persistence-reviewer` subagent, and the same two-layer write boundary can be assembled
 * programmatically with the Agent SDK. Who starts the run differs; the architecture does not.
 *
 * WHAT IS REUSED, NOT REBUILT (acceptance criterion: "reuses project settings and Skills"):
 *   - settingSources: ["user", "project"] loads this repo's CLAUDE.md (the "Investigating and
 *     filing bugs" pipeline), the .claude/rules, the .claude/skills/*, and the .claude/agents/
 *     persistence-reviewer subagent — the same files the CLI loads from `chapter-14/`.
 *   - skills: "all" enables the skills already written in Part II (bug-ticket-from-logs et al.).
 *   So the orchestration lives in Markdown, exactly as at the CLI; this file only supplies the
 *   harness, the two MCP connections, and the write boundary.
 *
 * THE CONSEQUENCE LADDER, IN OPTIONS:
 *   LEVEL 1 · observe   — Read/Grep/Glob (repo) + mcp__kamori__* (runtime), all read-only and
 *                         pre-approved in allowedTools.
 *   · delegation        — the persistence-reviewer subagent (read-only), loaded from the project.
 *   LEVEL 3 · external  — mcp__rcooni__create_issue, the single write. Deliberately NOT in
 *                         allowedTools, so it is not auto-allowed; it falls through to the two gates:
 *       gate ① hooks.PreToolUse — the deterministic invariant: rerun the Chapter 12 validator on the
 *                                 ticket body and DENY unless it passes. Never a judgment call.
 *       gate ② canUseTool       — human judgment: once the invariant holds, a person approves THIS
 *                                 filing, now. Never `dontAsk` for the external write.
 *
 * The Kamori read path may run under `dontAsk` in its own file; this composition keeps
 * permissionMode: "default" because it contains a write that MUST stop for a person.
 *
 * LOCAL OR REMOTE IS DEPLOYMENT, NOT ARCHITECTURE. By default this connects to the local Dockerized
 * Kamori (:3111) and rcooni (:3121) declared in .mcp.json. Set KAMORI_MCP_URL / RCOONI_MCP_URL to
 * point elsewhere; the option shapes are identical and the tool names are unchanged. If a server
 * is not running, it falls back to the in-process mock so the composition stays runnable offline
 * (see the honesty caveat in the chapter about the local stand-in).
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 *
 * Run:  npx tsx workbench/workbench.ts   (from the chapter-14/sdk/ folder, with ANTHROPIC_API_KEY set)
 *       Optionally: export KAMORI_MCP_URL=http://localhost:3111/mcp   (KAMORI_MCP_TOKEN for auth)
 *       Optionally: export RCOONI_MCP_URL=http://localhost:3121/mcp   (RCOONI_MCP_TOKEN for auth)
 *       Optionally: export RCOONI_AUTO_APPROVE=1   (approve the write without an interactive prompt)
 */
import { query } from "@anthropic-ai/claude-agent-sdk";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { randomUUID } from "node:crypto";
import { mockKamoriServer } from "../mock-kamori-server";
import { mockRcooniServer } from "../mock-rcooni-server";

// One idempotency key per RUN. Stable across retries within this run — so a re-sent write dedupes to
// a single ticket — and unique across runs, so a fresh run files a new ticket. Generated in code, not
// by the model, because a per-run identifier that stays stable across a retry is exactly what a model
// cannot reliably produce.
const RUN_KEY = randomUUID();

// PROJECT ROOT is two levels up from sdk/workbench/. It is the control plane's home: CLAUDE.md, the
// .claude/ skills + agents, the workflows/, and artifacts/ all live here, so settingSources loads the
// same files the CLI loads when you `cd chapter-14 && claude`, and the relative paths resolve
// identically. (The app itself lives one level down, in todo-mate/.)
const PROJECT_ROOT = new URL("../..", import.meta.url).pathname;
const VALIDATOR = resolve(
  PROJECT_ROOT,
  "workflows/bug-triage-from-evidence/check-required-ticket-fields.ts",
);

// Gate ①'s check, shared with the CLI hook: run the SAME canonical validator the CLI hook runs. Node
// executes the .ts file directly (type stripping), so no extra tooling is needed. Exit 0 = passed.
function ticketPasses(body: string): boolean {
  const dir = mkdtempSync(join(tmpdir(), "workbench-hook-"));
  const file = join(dir, "candidate-ticket.md");
  writeFileSync(file, body);
  const result = spawnSync(process.execPath, [VALIDATOR, file], { encoding: "utf8" });
  rmSync(dir, { recursive: true, force: true });
  return result.status === 0;
}

// Gate ②'s prompt: stop and ask a person. RCOONI_AUTO_APPROVE=1 approves without a TTY (for demos/CI).
async function askHuman(question: string): Promise<boolean> {
  if (process.env.RCOONI_AUTO_APPROVE === "1") return true;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = (await rl.question(`${question} [y/N] `)).trim().toLowerCase();
  rl.close();
  return answer === "y" || answer === "yes";
}

// The two connections. Real HTTP server if the *_MCP_URL is set, otherwise the in-process mock.
const kamoriUrl = process.env.KAMORI_MCP_URL;
const kamoriToken = process.env.KAMORI_MCP_TOKEN;
const kamori = kamoriUrl
  ? {
      type: "http" as const,
      url: kamoriUrl, // e.g. http://localhost:3111/mcp — read-only runtime evidence
      ...(kamoriToken ? { headers: { Authorization: `Bearer ${kamoriToken}` } } : {}),
    }
  : mockKamoriServer;

const rcooniUrl = process.env.RCOONI_MCP_URL;
const rcooniToken = process.env.RCOONI_MCP_TOKEN;
const rcooni = rcooniUrl
  ? {
      type: "http" as const,
      url: rcooniUrl, // e.g. http://localhost:3121/mcp — the single external write
      ...(rcooniToken ? { headers: { Authorization: `Bearer ${rcooniToken}` } } : {}),
    }
  : mockRcooniServer;

for await (const message of query({
  // The SAME short request the chapter makes at the CLI (Code 14.9). The method is not spelled out
  // here — the project's CLAUDE.md pipeline (loaded via settingSources) carries the orchestration:
  // gather -> review with persistence-reviewer -> draft with bug-ticket-from-logs -> file (gated).
  prompt:
    'Investigate the ToDo Mate persistence failure where a newly added task, such as "Buy milk," ' +
    "appears in the list but disappears after reload, and file a supported bug ticket.",
  options: {
    cwd: PROJECT_ROOT,
    // REUSE THE PROJECT'S CONTROL PLANE. This is what makes the workbench a configuration, not code:
    settingSources: ["user", "project"], // CLAUDE.md pipeline + .claude/rules + skills + the subagent
    skills: "all", // enable the skills already written in Part II
    // CONNECT BOTH SYSTEMS — one option each, identical in shape; the authority around them differs.
    mcpServers: { kamori, rcooni },
    // PRE-APPROVE ONLY THE READ-ONLY REACH. Repository + Kamori evidence, plus reading local files.
    // mcp__rcooni__create_issue is intentionally ABSENT: listing it would auto-allow the write and
    // collapse the two gates into one. It is left to the hook, then to canUseTool.
    allowedTools: [
      "Read",
      "Grep",
      "Glob",
      "mcp__kamori__list_services",
      "mcp__kamori__search_logs",
      "mcp__kamori__get_log",
      "mcp__kamori__trace_logs",
    ],
    // Not "dontAsk": this composition contains an external write that must stop for a person. The
    // unlisted write is not auto-allowed, so it reaches the hook and then canUseTool.
    permissionMode: "default",
    // GATE ① — the deterministic invariant. Deny the write unless the ticket passed the validator.
    hooks: {
      PreToolUse: [
        {
          matcher: "mcp__rcooni__create_issue",
          hooks: [
            async (input) => {
              if (input.hook_event_name !== "PreToolUse") return { continue: true };
              if (input.tool_name !== "mcp__rcooni__create_issue") return { continue: true };
              const body = (input.tool_input as { body?: string })?.body ?? "";
              if (ticketPasses(body)) return { continue: true }; // fall through to Gate ②
              return {
                hookSpecificOutput: {
                  hookEventName: "PreToolUse",
                  permissionDecision: "deny",
                  permissionDecisionReason:
                    "rcooni create_issue denied: the ticket did not pass the Chapter 12 validator " +
                    "(check-required-ticket-fields.ts). Revise the ticket and retry.",
                },
              };
            },
          ],
        },
      ],
    },
    // GATE ② — human judgment. Only reached once the invariant holds. Everything else is allowed; the
    // external write stops for a person, and the per-run idempotency key is stamped here on approval.
    canUseTool: async (toolName, toolInput) => {
      if (toolName !== "mcp__rcooni__create_issue") {
        return { behavior: "allow", updatedInput: toolInput };
      }
      const title = (toolInput as { title?: string }).title ?? "(untitled)";
      const approved = await askHuman(`\nFile this issue into rcooni?\n  title: ${title}`);
      return approved
        ? { behavior: "allow", updatedInput: { ...toolInput, idempotency_key: RUN_KEY } }
        : { behavior: "deny", message: "Human declined to file this issue." };
    },
  },
})) {
  // Stream the whole pipeline so it is observable before you review it: the repo/Kamori gather, the
  // subagent review, the drafted ticket, the (gated) write attempt, and the returned { id, url }.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block) console.log(block.text);
      else if ("name" in block) console.log(`Tool: ${block.name}`);
    }
  } else if (message.type === "result") {
    console.log(`Done: ${message.subtype}`);
  }
}
