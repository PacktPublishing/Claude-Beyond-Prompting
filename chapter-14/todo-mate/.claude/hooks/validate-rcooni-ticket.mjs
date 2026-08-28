#!/usr/bin/env node
/**
 * validate-rcooni-ticket.mjs — the deterministic half of Chapter 14's two-layer write gate.
 *
 * A `PreToolUse` hook matched to `mcp__rcooni__create_issue`. It is the machine invariant:
 * "never file an unvalidated ticket." It runs the SAME canonical Chapter 12 validator the rest
 * of the workflow uses (workflows/bug-triage-from-evidence/check-required-ticket-fields.ts) on the
 * ticket body, and DENIES the write if it does not pass.
 *
 * It does NOT approve valid tickets — on pass it stays silent and lets the call fall through to the
 * SECOND layer: the human approval prompt (canUseTool in the SDK, the interactive prompt in the CLI).
 * Layer 1 = "is this allowed to be filed at all?" (here). Layer 2 = "should we file this one, now?".
 *
 * Contract (Claude Code PreToolUse hooks):
 *   - stdin: JSON with { tool_name, tool_input, ... }
 *   - deny:  print { hookSpecificOutput: { hookEventName, permissionDecision: "deny", ... } }, exit 0
 *   - pass:  exit 0 with no decision, so the normal permission flow (the human) still runs
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hookDir = dirname(fileURLToPath(import.meta.url));
// hookDir = <chapter>/todo-mate/.claude/hooks -> the validator lives at <chapter>/workflows/...
const validator = resolve(
  hookDir,
  "../../../workflows/bug-triage-from-evidence/check-required-ticket-fields.ts",
);

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    }),
  );
  process.exit(0);
}

// Read the hook payload from stdin.
let raw = "";
process.stdin.setEncoding("utf8");
for await (const chunk of process.stdin) raw += chunk;

let payload = {};
try {
  payload = JSON.parse(raw || "{}");
} catch {
  // Unparseable payload: fail closed for the guarded tool.
  deny("rcooni write blocked: could not parse the PreToolUse payload.");
}

// Only gate the rcooni write; let everything else proceed untouched.
if (payload.tool_name !== "mcp__rcooni__create_issue") process.exit(0);

const body = payload.tool_input?.body ?? "";

// Run the canonical validator on the candidate ticket body. Node runs the .ts file directly
// (type stripping), so the hook needs no extra tooling.
const dir = mkdtempSync(join(tmpdir(), "rcooni-hook-"));
const file = join(dir, "candidate-ticket.md");
writeFileSync(file, body);
const result = spawnSync(process.execPath, [validator, file], { encoding: "utf8" });
rmSync(dir, { recursive: true, force: true });

if (result.status === 0) {
  // Validated. Stay silent so the human approval layer (Layer 2) still decides.
  process.exit(0);
}

deny(
  "rcooni create_issue denied: the ticket did not pass the Chapter 12 validator " +
    "(check-required-ticket-fields.ts). Revise the ticket and retry.\n\n" +
    (result.stdout || result.stderr || "").trim(),
);
