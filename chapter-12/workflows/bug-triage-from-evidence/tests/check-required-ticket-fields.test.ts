/**
 * check-required-ticket-fields.test.ts
 *
 * Chapter 12 — the executable tests for the tool-backed validator
 * (workflows/bug-triage-from-evidence/check-required-ticket-fields.ts).
 *
 * The chapter is explicit that the validator enforces the CHECKABLE subset of
 * output-contract.md (Code 12.4), and that "when one of those checkable rules changes,
 * this script and its tests change with it." This file IS those tests.
 *
 * They are deliberately BLACK-BOX: each test runs the validator the same way the workflow
 * does (Code 12.2 / 12.5 / 12.8) — `node check-required-ticket-fields.ts <ticket>` — and
 * asserts on the observable action contract (Table 12.1): the exit status, the pass/fail
 * OBSERVATION on stdout (Code 12.6 / 12.11), and the Kamori-shaped diagnostics on stderr.
 * Nothing imports the validator's internals, so the tests exercise exactly the surface the
 * rest of the workflow depends on, and the validator needs no change to be testable.
 *
 * Zero dependencies: Node's built-in test runner only. Run from the chapter-12 directory:
 *   $ node --test workflows/bug-triage-from-evidence/tests/check-required-ticket-fields.test.ts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const VALIDATOR = resolve(HERE, "..", "check-required-ticket-fields.ts");
const REPO_ROOT = resolve(HERE, "..", "..", "..");

// The exact curly-quote placeholder the contract bans (Code 12.4 / Code 12.6). Kept as a
// literal so a test fails loudly if the manuscript's wording ever drifts from the code.
const DISALLOWED_PLACEHOLDER =
  "- Expected behavior: contains the disallowed placeholder “The application should work normally.”";

interface Run {
  status: number | null;
  stdout: string;
  stderr: string;
}

// Run the validator against a ticket path, exactly as the workflow invokes it.
function runValidator(ticketPath: string): Run {
  const result = spawnSync(process.execPath, [VALIDATOR, ticketPath], { encoding: "utf8" });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

// Write a throwaway ticket to a temp file so each rule is tested in isolation, without
// touching the reproducible repo samples (artifacts/generated/*.md).
function withTicket(contents: string, run: (path: string) => void): void {
  const dir = mkdtempSync(join(tmpdir(), "ticket-validator-"));
  const path = join(dir, "ticket.md");
  try {
    writeFileSync(path, contents, "utf8");
    run(path);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// A ticket that passes every checkable rule: title, all four sections, real evidence, and a
// specific expected behavior. Individual tests break one rule at a time against this baseline.
const VALID_TICKET = [
  "# Bug: Todo list does not persist after refresh",
  "",
  "## Summary",
  "Tasks added in the Todo app disappear after the page reloads.",
  "",
  "## Expected behavior",
  "A task added before a refresh should still appear after the page reloads.",
  "",
  "## Evidence",
  "Kamori log excerpt (trace_id trc_51y8un): skipped write because the serialized task list was empty.",
  "",
  "## Open questions",
  "Why was the serialized task list empty at save time? The root cause is still unconfirmed.",
  "",
].join("\n");

// Parse the two structured JSON log lines the validator writes to stderr (Code 12.6 note).
function stderrLogs(stderr: string): Array<Record<string, unknown>> {
  return stderr
    .split("\n")
    .filter((line) => line.trim().length > 0)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

// --- The two canonical cases from the chapter -----------------------------------------

test("canonical failing sample reproduces Code 12.6 exactly", () => {
  const ticket = join(REPO_ROOT, "artifacts", "generated", "bug-ticket.md");
  const { status, stdout } = runValidator(ticket);

  assert.equal(status, 1, "a not-ready ticket must exit 1");
  assert.equal(
    stdout,
    "Ticket validation failed.\n\n" +
      "Missing required content:\n" +
      "- Evidence: no log excerpt provided\n" +
      DISALLOWED_PLACEHOLDER +
      "\n\n" +
      "Next permitted step:\n" +
      "Revise the ticket using the available evidence.\n",
    "stdout must match the observation shown in Code 12.6",
  );
});

test("canonical revised sample passes (Code 12.11)", () => {
  const ticket = join(REPO_ROOT, "artifacts", "generated", "bug-ticket-revised.md");
  const { status, stdout } = runValidator(ticket);

  assert.equal(status, 0, "the evidence-grounded revision must exit 0");
  assert.equal(stdout, "Ticket validation passed.\n");
});

// --- Pass path -------------------------------------------------------------------------

test("a fully valid ticket passes", () => {
  withTicket(VALID_TICKET, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 0);
    assert.equal(stdout, "Ticket validation passed.\n");
  });
});

// --- Rule 1: the level-one title ------------------------------------------------------

test("a ticket with no level-one title fails", () => {
  const noTitle = VALID_TICKET.replace("# Bug: Todo list does not persist after refresh", "");
  withTicket(noTitle, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Title: missing level-one bug title/);
  });
});

// --- Rule 2: required sections present ------------------------------------------------

test("a missing required section is named", () => {
  // Drop the Open questions section entirely.
  const missing = VALID_TICKET.split("\n## Open questions")[0] + "\n";
  withTicket(missing, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Open questions: section is missing/);
  });
});

// --- Rule 3: Evidence must be a real reference ----------------------------------------

for (const dash of ["-", "—", "–"]) {
  test(`a dash-only Evidence section (${dash}) fails as no evidence`, () => {
    const dashed = VALID_TICKET.replace(
      "Kamori log excerpt (trace_id trc_51y8un): skipped write because the serialized task list was empty.",
      dash,
    );
    withTicket(dashed, (path) => {
      const { status, stdout } = runValidator(path);
      assert.equal(status, 1);
      assert.match(stdout, /- Evidence: no log excerpt provided/);
    });
  });
}

test('an Evidence section of "Not provided" fails as no evidence', () => {
  const notProvided = VALID_TICKET.replace(
    "Kamori log excerpt (trace_id trc_51y8un): skipped write because the serialized task list was empty.",
    "Not provided",
  );
  withTicket(notProvided, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Evidence: no log excerpt provided/);
  });
});

// --- Rule 4: Expected behavior --------------------------------------------------------

test("the disallowed Expected behavior placeholder fails every run", () => {
  const placeholder = VALID_TICKET.replace(
    "A task added before a refresh should still appear after the page reloads.",
    "The application should work normally.",
  );
  withTicket(placeholder, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.ok(
      stdout.includes(DISALLOWED_PLACEHOLDER),
      "stdout must name the disallowed placeholder with the manuscript's curly quotes",
    );
  });
});

test("a dash-only Expected behavior fails as no specific outcome", () => {
  const dashed = VALID_TICKET.replace(
    "A task added before a refresh should still appear after the page reloads.",
    "—",
  );
  withTicket(dashed, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Expected behavior: describes no specific outcome/);
  });
});

// --- "Checks readiness, not truth" (the chapter's explicit claim) ---------------------

test("a vague-but-not-placeholder Expected behavior passes (readiness, not truth)", () => {
  // The chapter states a similarly vague line that is NOT the literal placeholder can pass if
  // the other checks succeed: the validator confirms structure, not correctness.
  const vague = VALID_TICKET.replace(
    "A task added before a refresh should still appear after the page reloads.",
    "The application should behave as expected.",
  );
  withTicket(vague, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 0);
    assert.equal(stdout, "Ticket validation passed.\n");
  });
});

// --- Observation ordering (Evidence before Expected behavior, matching Code 12.6) -----

test("Evidence is reported before Expected behavior", () => {
  const ticket = join(REPO_ROOT, "artifacts", "generated", "bug-ticket.md");
  const { stdout } = runValidator(ticket);
  assert.ok(
    stdout.indexOf("- Evidence:") < stdout.indexOf("- Expected behavior:"),
    "the failing observation must list Evidence before Expected behavior (Code 12.6 order)",
  );
});

// --- Stderr: Kamori-shaped structured logs --------------------------------------------

test("a failing run writes a started + failed Kamori log pair to stderr", () => {
  const ticket = join(REPO_ROOT, "artifacts", "generated", "bug-ticket.md");
  const { stderr } = runValidator(ticket);
  const logs = stderrLogs(stderr);

  assert.equal(logs.length, 2, "exactly two structured log lines (start, finish)");
  for (const entry of logs) {
    // The audited Kamori envelope: service / level / message / trace_id, fields spread FLAT.
    assert.equal(entry.service, "ticket-validator");
    assert.ok("level" in entry && "message" in entry && "trace_id" in entry);
    assert.ok(!("details" in entry), "no `details` wrapper — fields are flat (audited format)");
  }
  assert.equal(logs[0].trace_id, logs[1].trace_id, "both lines share one per-run trace_id");
  assert.equal(logs[0].level, "info");
  assert.equal(logs[0].message, "ticket validation started");
  assert.equal(logs[1].level, "warn");
  assert.equal(logs[1].message, "ticket validation failed");
  assert.ok(Array.isArray(logs[1].problems), "problems is a flat top-level field");
});

test("a passing run finishes with an info 'ticket validation passed' log", () => {
  const ticket = join(REPO_ROOT, "artifacts", "generated", "bug-ticket-revised.md");
  const { stderr } = runValidator(ticket);
  const logs = stderrLogs(stderr);

  assert.equal(logs.at(-1)?.level, "info");
  assert.equal(logs.at(-1)?.message, "ticket validation passed");
});

// --- Usage / read failures (exit 2, a useful message — never a bare "Error") ----------

test("no argument exits 2 with a usage message", () => {
  const result = spawnSync(process.execPath, [VALIDATOR], { encoding: "utf8" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage: node check-required-ticket-fields\.ts <ticket\.md>/);
});

test("an unreadable ticket path exits 2 with a located message", () => {
  const { status, stderr } = runValidator(join(REPO_ROOT, "artifacts", "generated", "does-not-exist.md"));
  assert.equal(status, 2);
  assert.match(stderr, /Could not read ticket at /);
});
