/**
 * check-required-release-note-fields.ts
 *
 * Chapter 12 — "From Response to Action", closing section "Why Skills Often Need Tools",
 * the validate-release-notes example: "The artifact differs; the pattern remains the same."
 *
 * This is the release-note twin of check-required-ticket-fields.ts. It applies the SAME
 * tool-backed pattern the chapter builds for the bug ticket — a bounded skill (pr-summary),
 * an output contract (release-note/output-contract.md), a deterministic check, and a
 * workflow that manages revision and handoff — to a different generated artifact.
 *
 * CONSEQUENCE LADDER: LOCAL EXECUTION (level 2, Figure 12.1). Reads one file, changes nothing.
 * The rules below are the code twin of release-note/output-contract.md; like the ticket
 * validator, this script does NOT load that contract at runtime — the contract documents the
 * standard, the code enforces it. It checks READINESS, NOT TRUTH.
 *
 * Run (from the chapter-13 companion-repository directory):
 *   $ node workflows/release-note/check-required-release-note-fields.ts artifacts/generated/pr-summary.md
 */
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

// Kamori-format structured logging to STDERR, matching ToDo Mate's backend logger: the
// envelope is service / level / message / trace_id with any extra fields spread FLAT at the
// top level (no `details` wrapper — the SDK sends the event verbatim, Kamori adds received_at
// on ingest). STDOUT carries only the human-readable contract result.
type LogLevel = "info" | "warn" | "error";

// One trace_id per run correlates this validator's start and finish lines.
const TRACE_ID = "trc_" + randomUUID().slice(0, 6);

function kamoriLog(level: LogLevel, message: string, fields: Record<string, unknown> = {}): void {
  process.stderr.write(
    JSON.stringify({ service: "release-note-validator", level, message, trace_id: TRACE_ID, ...fields }) + "\n",
  );
}

// Known non-answer from the pr-summary template — must fail every run (Code 12.4 pattern).
const DISALLOWED_SUMMARY = "Not specified — add context here.";
const DASH_ONLY = /^[\s—–-]*$/;

interface Section {
  heading: string;
  body: string;
}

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
      hasTitle = true;
    } else if (/^##\s+\S/.test(line)) {
      flush();
      current = line.replace(/^##\s+/, "").trim();
    } else if (current !== null) {
      buffer.push(line);
    }
  }
  flush();
  return { hasTitle, sections };
}

const REQUIRED_SECTIONS = ["Summary", "Changes Made", "Deferred", "Open questions"];

function validate(markdown: string): string[] {
  const { hasTitle, sections } = parse(markdown);
  const problems: string[] = [];

  if (!hasTitle) {
    problems.push("- Title: missing level-one release title");
  }

  for (const name of REQUIRED_SECTIONS) {
    if (!sections.has(name.toLowerCase())) {
      problems.push(`- ${name}: section is missing`);
    }
  }

  // Content checks ordered Changes Made -> Summary so a two-failure result reads the same way
  // as the ticket example's Evidence -> Expected behavior ordering (Code 12.6).
  const changes = sections.get("changes made");
  if (changes && DASH_ONLY.test(changes.body)) {
    problems.push("- Changes Made: no concrete changes listed");
  }

  const summary = sections.get("summary");
  if (summary) {
    if (summary.body.includes(DISALLOWED_SUMMARY)) {
      problems.push("- Summary: contains the disallowed placeholder “Not specified — add context here.”");
    } else if (DASH_ONLY.test(summary.body)) {
      problems.push("- Summary: describes no shipped change");
    }
  }

  return problems;
}

function main(): void {
  const path = process.argv[2];
  if (!path) {
    process.stderr.write("Usage: node check-required-release-note-fields.ts <release-note.md>\n");
    process.exit(2);
  }

  kamoriLog("info", "release note validation started", { path });

  let markdown: string;
  try {
    markdown = readFileSync(path, "utf8");
  } catch (err) {
    kamoriLog("error", "release note could not be read", { path, error: String(err) });
    process.stderr.write(`Could not read release note at ${path}\n`);
    process.exit(2);
  }

  const problems = validate(markdown);

  if (problems.length === 0) {
    kamoriLog("info", "release note validation passed", { path });
    process.stdout.write("Release note validation passed.\n");
    process.exit(0);
  }

  // Same observation shape as the ticket validator: name the failed rules, stay in scope,
  // state the next permitted action. The workflow (WORKFLOW.md) turns this into a bounded
  // decision: pass -> review, one revision on failure, stop-and-ask on a second failure.
  kamoriLog("warn", "release note validation failed", { path, problems });
  process.stdout.write("Release note validation failed.\n\n");
  process.stdout.write("Missing required content:\n");
  process.stdout.write(problems.join("\n") + "\n\n");
  process.stdout.write("Next permitted step:\n");
  process.stdout.write("Revise the release note using the available evidence.\n");
  process.exit(1);
}

main();
