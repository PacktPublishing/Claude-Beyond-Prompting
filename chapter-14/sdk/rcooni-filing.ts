/**
 * rcooni-filing.ts
 *
 * "From Markdown to Code" (Chapter 14) — the code twin of filing a validated ticket behind the
 * two-layer approval boundary. This is the workbench's single EXTERNAL-STATE action: it takes the
 * validated bug ticket and files it into the rcooni tracker via `create_issue`, then returns the
 * audit URL.
 *
 * The CLI expresses this boundary with a `PreToolUse` hook (.claude/settings.json +
 * .claude/hooks/validate-rcooni-ticket.mjs) plus the interactive approval prompt. The Agent SDK
 * expresses the SAME boundary with two options — and NEITHER may be `dontAsk`:
 *
 *   1. hooks.PreToolUse  — the deterministic invariant. Runs the canonical Chapter 12 validator on
 *                          the ticket body and DENIES the write unless it passes. Layer 1.
 *   2. canUseTool        — human judgment. Once the invariant holds, stop and ask a person before
 *                          the write runs. Layer 2.
 *
 * Order in the permission pipeline: PreToolUse hook (deny invalid) -> canUseTool (human approves the
 * valid one). This is the deliberate OPPOSITE of `kamori-investigation.ts`, whose read-only tools
 * run under `permissionMode: "dontAsk"`. Same MCP protocol; opposite ends of the consequence ladder.
 *
 * NOTE ON allowedTools: `mcp__rcooni__create_issue` is intentionally NOT listed there. `allowedTools`
 * auto-allows (skips the prompt); listing the write would collapse the two layers into one. Only
 * `Read` is pre-approved (to load the ticket); the write falls through to the hook and then canUseTool.
 *
 * PER-RUN IDEMPOTENCY. This run stamps one code-generated `idempotency_key` (a UUID) onto the write
 * at the approval step, so every write attempt in this run collapses to a single ticket, while a new
 * run files a new ticket. The key is generated in code — not by the model — because a per-run
 * identifier that stays stable across a retry is exactly what a model can't reliably produce.
 *
 * LOCAL OR REMOTE IS DEPLOYMENT, NOT ARCHITECTURE. By default this connects to the local Dockerized
 * rcooni (http://localhost:3121/mcp). Set RCOONI_MCP_URL to point elsewhere; the option shape is
 * identical and the tool keeps its name. If neither is running, it falls back to the in-process mock
 * in `mock-rcooni-server.ts` so the filing shape stays runnable offline (see the honesty caveat).
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 *
 * Run:  npm run rcooni-filing   (from this chapter-14/sdk/ folder, with ANTHROPIC_API_KEY set)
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
import { mockRcooniServer } from "./mock-rcooni-server";

// One idempotency key per RUN (per process invocation). Stable across retries within this run — so a
// re-sent write dedupes to a single ticket — and unique across runs, so a fresh run files a new ticket.
const RUN_KEY = randomUUID();

// PROJECT ROOT is one level up from sdk/. The generated ticket and the canonical validator both
// live under it, so the relative paths resolve exactly as they do from the CLI.
const PROJECT_ROOT = new URL("..", import.meta.url).pathname;
const VALIDATOR = resolve(PROJECT_ROOT, "workflows/bug-triage-from-evidence/check-required-ticket-fields.ts");
// A VALID, corrected ticket, so this script demonstrates the happy path: hook passes -> human
// approves -> filed -> audit url. Point it at the deliberately-failing artifacts/generated/bug-ticket.md
// instead to watch Layer 1 (the PreToolUse hook) deny the write before it ever reaches a human.
const TICKET_PATH = "artifacts/generated/bug-ticket-filed.md";

// Layer 1's check, shared by the hook below: run the SAME validator the CLI hook runs. Node executes
// the .ts file directly (type stripping), so no extra tooling is needed. Exit 0 = the ticket passed.
function ticketPasses(body: string): boolean {
  const dir = mkdtempSync(join(tmpdir(), "rcooni-sdk-hook-"));
  const file = join(dir, "candidate-ticket.md");
  writeFileSync(file, body);
  const result = spawnSync(process.execPath, [VALIDATOR, file], { encoding: "utf8" });
  rmSync(dir, { recursive: true, force: true });
  return result.status === 0;
}

// Layer 2's prompt: stop and ask a person. RCOONI_AUTO_APPROVE=1 approves without a TTY (for demos/CI).
async function askHuman(question: string): Promise<boolean> {
  if (process.env.RCOONI_AUTO_APPROVE === "1") return true;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = (await rl.question(`${question} [y/N] `)).trim().toLowerCase();
  rl.close();
  return answer === "y" || answer === "yes";
}

// Connect to rcooni: the real HTTP server if RCOONI_MCP_URL is set, otherwise the in-process mock.
const rcooniUrl = process.env.RCOONI_MCP_URL;
const rcooniToken = process.env.RCOONI_MCP_TOKEN;
const rcooni = rcooniUrl
  ? {
      type: "http" as const,
      url: rcooniUrl, // e.g. http://localhost:3121/mcp — the endpoint from .mcp.json
      ...(rcooniToken ? { headers: { Authorization: `Bearer ${rcooniToken}` } } : {}),
    }
  : mockRcooniServer; // in-process "sdk" transport — same tool name, no server to run

for await (const message of query({
  // The task IS the filing step: load the validated ticket and file it once. The model does not
  // re-judge readiness — the deterministic hook does — and it must not file without approval.
  prompt:
    `Read ${TICKET_PATH}. File it into the rcooni tracker by calling create_issue with:\n` +
    "  - title: the ticket's level-1 heading\n" +
    "  - body: the full file contents (Markdown)\n" +
    "Then report the returned id and url. Do not modify the ticket or file anything else.\n" +
    "(The run's idempotency_key is added automatically at the approval step — you don't set it.)",
  options: {
    cwd: PROJECT_ROOT,
    // Connect the write-capable server. One option, exactly like the Kamori connection.
    mcpServers: { rcooni },
    // Pre-approve ONLY reading the ticket. The write is deliberately absent (see the header note).
    allowedTools: ["Read"],
    // Default mode: the unlisted write is not auto-allowed, so it reaches the hook, then canUseTool.
    // NOT "dontAsk" — that is for the read-only Kamori path, never for this external write.
    permissionMode: "default",
    // LAYER 1 — the deterministic invariant. Deny the write unless the ticket passed the validator.
    hooks: {
      PreToolUse: [
        {
          matcher: "mcp__rcooni__create_issue",
          hooks: [
            async (input) => {
              if (input.hook_event_name !== "PreToolUse") return { continue: true };
              if (input.tool_name !== "mcp__rcooni__create_issue") return { continue: true };
              const body = (input.tool_input as { body?: string })?.body ?? "";
              if (ticketPasses(body)) return { continue: true }; // fall through to Layer 2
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
    // LAYER 2 — human judgment. Only reached once the invariant holds. Everything else is allowed;
    // the write stops for a person.
    canUseTool: async (toolName, toolInput) => {
      if (toolName !== "mcp__rcooni__create_issue") {
        return { behavior: "allow", updatedInput: toolInput };
      }
      const title = (toolInput as { title?: string }).title ?? "(untitled)";
      const approved = await askHuman(`\nFile this issue into rcooni?\n  title: ${title}`);
      // Stamp the per-run idempotency key here (Layer 2). Every approved write attempt in this run
      // carries the same RUN_KEY, so it dedupes to one ticket; a fresh run has a new key -> new ticket.
      return approved
        ? { behavior: "allow", updatedInput: { ...toolInput, idempotency_key: RUN_KEY } }
        : { behavior: "deny", message: "Human declined to file this issue." };
    },
  },
})) {
  // Stream the run: the Read, the (gated) write attempt, and the returned { id, url } audit trail.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block) console.log(block.text);
      else if ("name" in block) console.log(`Tool: ${block.name}`);
    }
  } else if (message.type === "result") {
    console.log(`Done: ${message.subtype}`);
  }
}
