/**
 * check-required-ticket-fields.ts
 *
 * Chapter 12 — "From Response to Action: Designing Tool-Backed Workflows".
 *
 * This is the tool-backed ACTION at the centre of the chapter: a small, deterministic
 * validator that turns the question "is this ticket ready to move forward?" into a
 * repeatable, non-model check. It reads one generated ticket and reports whether it meets
 * the workflow's minimum structural standard before a developer spends time on it.
 *
 * WHERE IT SITS ON THE CONSEQUENCE LADDER (chapter section "Different Tools, Different Kinds
 * of Agency", Figure 12.1): LOCAL EXECUTION (level 2). It runs a bounded command in the local
 * working environment and produces an observation. It does NOT modify the ticket, the project,
 * or any external system, so it needs no approval step to run and is safe to run repeatedly.
 *
 * THE ACTION CONTRACT (Table 12.1) this file implements, row by row:
 *   Input            -> a path to a generated bug ticket (argv[2]); read-only.
 *   Allowed effect   -> read the ticket and check its required sections against the
 *                       output contract (workflows/bug-triage-from-evidence/output-contract.md).
 *   Observation      -> a pass/fail result naming any missing, empty, or invalid sections.
 *   Failure behavior -> reported here as evidence; the WORKFLOW (WORKFLOW.md, Code 12.8)
 *                       decides recovery: one grounded revision, then stop for a human.
 *   Human boundary   -> never files the ticket, assigns severity, edits source, or touches
 *                       external systems. This script only observes.
 *
 * The validator checks READINESS, NOT TRUTH: a pass means the ticket meets the checkable
 * standard, not that its claims are correct. Human review remains the semantic check.
 *
 * The rules below enforce the CHECKABLE subset of output-contract.md (Code 12.4). As the chapter
 * notes, the script does NOT load that file at runtime — the contract DOCUMENTS the full standard;
 * this code ENFORCES the part a deterministic check can confirm. When one of those checkable rules
 * changes, this script and its tests change with it. Rules that need human judgment (for example,
 * whether Open questions should still say None when the root cause is unconfirmed) stay in the
 * contract without a matching check here.
 *
 * Run (from the chapter-13 companion-repository directory):
 *   $ node workflows/bug-triage-from-evidence/check-required-ticket-fields.ts artifacts/generated/bug-ticket.md
 */
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

// --- Kamori-format structured logging -------------------------------------------------
// Standing project rule: all structured logs use the Kamori envelope
// (service / level / message / trace_id), with any extra fields spread FLAT at the top
// level — the exact shape ToDo Mate's backend emits through @usekamori/sdk
// (todo-mate/server/src/logger.ts) and the shape Kamori stores. There is no `details`
// wrapper: the SDK sends the event object verbatim, and Kamori adds `received_at` on ingest
// (a client never sends it). Diagnostics go to STDERR so STDOUT carries only the
// human-readable contract result the workflow reads (Code 12.6).
type LogLevel = "info" | "warn" | "error";

// One trace_id per run correlates this validator's start and finish lines — the same
// "one trace_id per action" convention the Chapter 13 Kamori investigation relies on.
const TRACE_ID = "trc_" + randomUUID().slice(0, 6);

function kamoriLog(level: LogLevel, message: string, fields: Record<string, unknown> = {}): void {
  process.stderr.write(
    JSON.stringify({ service: "ticket-validator", level, message, trace_id: TRACE_ID, ...fields }) + "\n",
  );
}

// --- The disallowed placeholder (Code 12.4 / output-contract.md) ----------------------
// A known non-answer the contract must fail on every run. This is exactly the kind of
// repeated, structural, bounded rule the chapter says belongs in a deterministic validator
// rather than in the Skill (Code 12.7 shows why piling such checks into SKILL.md fails).
const DISALLOWED_EXPECTED_BEHAVIOR = "The application should work normally.";

// A lone dash (em dash, en dash, or hyphen) is the empty-evidence tell from Code 12.1.
// The contract is explicit: "A dash doesn't count as evidence."
const DASH_ONLY = /^[\s—–-]*$/;

// "Not provided" is the generic fallback the contract allows for OTHER fields, but it is NOT
// evidence. In the Evidence section it must fail exactly like a dash: when no evidence exists the
// ticket is not ready, and a human must supply it (Code 12.4 Evidence rule / Code 12.8 stop path).
const NOT_PROVIDED = /^not provided\.?$/i;

interface Section {
  heading: string;
  body: string;
}

// Parse the ticket into its level-one title and level-two sections. Deliberately simple:
// the validator's job is a bounded structural check, not a full Markdown parse. "The safest
// useful tool is often the smallest one that answers the workflow's next question."
function parse(markdown: string): { hasTitle: boolean; sections: Map<string, Section> } {
  const lines = markdown.split("\n");
  const sections = new Map<string, Section>();
  let hasTitle = false;
  let current: string | null = null;
  let buffer: string[] = [];

  const flush = (): void => {
    if (current !== null) {
      sections.set(current.toLowerCase(), { heading: current, body: buffer.join("\n").trim() });
    }
    buffer = [];
  };

  for (const line of lines) {
    if (/^#\s+\S/.test(line)) {
      // A level-one heading ("# ...") is the required bug title.
      hasTitle = true;
    } else if (/^##\s+\S/.test(line)) {
      // A level-two heading ("## ...") starts a required content section.
      flush();
      current = line.replace(/^##\s+/, "").trim();
    } else if (current !== null) {
      buffer.push(line);
    }
  }
  flush();
  return { hasTitle, sections };
}

// The five required parts, in output-contract.md order (Code 12.4). Presence is checked in
// this order; content violations are appended afterwards so the failing sample reproduces
// the ordering shown in Code 12.6 (Evidence before Expected behavior).
const REQUIRED_SECTIONS = ["Summary", "Expected behavior", "Evidence", "Open questions"];

function validate(markdown: string): string[] {
  const { hasTitle, sections } = parse(markdown);
  const problems: string[] = [];

  // Rule 1: a level-one bug title must exist.
  if (!hasTitle) {
    problems.push("- Title: missing level-one bug title");
  }

  // Rule 2: every required section heading must be present.
  for (const name of REQUIRED_SECTIONS) {
    if (!sections.has(name.toLowerCase())) {
      problems.push(`- ${name}: section is missing`);
    }
  }

  // Rule 3 (Evidence): checked BEFORE Expected behavior so the observation matches Code 12.6.
  // The Evidence section must carry a real reference (log excerpt, trace ID, ...). A dash, an empty
  // body, or a bare "Not provided" doesn't count — "The validator checks readiness, not truth", but
  // absent evidence is a readiness failure another developer would hit immediately.
  const evidence = sections.get("evidence");
  if (evidence && (DASH_ONLY.test(evidence.body) || NOT_PROVIDED.test(evidence.body.trim()))) {
    problems.push("- Evidence: no log excerpt provided");
  }

  // Rule 4 (Expected behavior): must describe a specific outcome and must not be the known
  // placeholder. Curly quotes and the trailing period match the manuscript's Code 12.6 exactly.
  const expected = sections.get("expected behavior");
  if (expected) {
    if (expected.body.includes(DISALLOWED_EXPECTED_BEHAVIOR)) {
      problems.push(
        "- Expected behavior: contains the disallowed placeholder “The application should work normally.”",
      );
    } else if (DASH_ONLY.test(expected.body)) {
      problems.push("- Expected behavior: describes no specific outcome");
    }
  }

  return problems;
}

// --- Entry point ----------------------------------------------------------------------
function main(): void {
  const path = process.argv[2];
  if (!path) {
    // Failure behavior from the action contract: a bounded, useful message, never a bare
    // "Error". Even the usage error tells the caller what to do next.
    process.stderr.write("Usage: node check-required-ticket-fields.ts <ticket.md>\n");
    process.exit(2);
  }

  kamoriLog("info", "ticket validation started", { path });

  let markdown: string;
  try {
    markdown = readFileSync(path, "utf8");
  } catch (err) {
    kamoriLog("error", "ticket could not be read", { path, error: String(err) });
    process.stderr.write(`Could not read ticket at ${path}\n`);
    process.exit(2);
  }

  const problems = validate(markdown);

  if (problems.length === 0) {
    // A PASS confirms the ticket met the workflow's checkable requirements — readiness, not
    // truth. Code 12.8: on pass, the workflow continues to human review.
    kamoriLog("info", "ticket validation passed", { path });
    process.stdout.write("Ticket validation passed.\n");
    process.exit(0);
  }

  // A FAIL returns the OBSERVATION the workflow acts on (Code 12.3 / Code 12.6): it names the
  // failed rules, keeps its conclusion within the scope of the check, and states the next
  // permitted action — nothing more. It does not solve the bug or judge the evidence.
  kamoriLog("warn", "ticket validation failed", { path, problems });
  process.stdout.write("Ticket validation failed.\n\n");
  process.stdout.write("Missing required content:\n");
  process.stdout.write(problems.join("\n") + "\n\n");
  process.stdout.write("Next permitted step:\n");
  process.stdout.write("Revise the ticket using the available evidence.\n");
  process.exit(1);
}

main();
