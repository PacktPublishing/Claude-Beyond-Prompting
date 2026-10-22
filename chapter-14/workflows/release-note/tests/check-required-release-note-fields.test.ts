/**
 * check-required-release-note-fields.test.ts
 *
 * Chapter 12 — "Applying the same pattern to release notes". The executable tests for the
 * release-note twin of the ticket validator (check-required-release-note-fields.ts).
 *
 * "The artifact differs; the pattern remains the same." These tests mirror
 * tests/check-required-ticket-fields.test.ts: black-box runs of the validator the same way
 * the workflow invokes it, asserting the observable action contract (exit status, the pass/fail
 * observation on stdout, and the Kamori-shaped diagnostics on stderr). Nothing imports the
 * validator's internals.
 *
 * Zero dependencies: Node's built-in test runner only. Run from the chapter-14 directory:
 *   $ node --test workflows/release-note/tests/check-required-release-note-fields.test.ts
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const VALIDATOR = resolve(HERE, "..", "check-required-release-note-fields.ts");
const REPO_ROOT = resolve(HERE, "..", "..", "..");

const DISALLOWED_PLACEHOLDER =
  "- Summary: contains the disallowed placeholder “Not specified — add context here.”";

interface Run {
  status: number | null;
  stdout: string;
  stderr: string;
}

function runValidator(notePath: string): Run {
  const result = spawnSync(process.execPath, [VALIDATOR, notePath], { encoding: "utf8" });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

function withNote(contents: string, run: (path: string) => void): void {
  const dir = mkdtempSync(join(tmpdir(), "release-note-validator-"));
  const path = join(dir, "pr-summary.md");
  try {
    writeFileSync(path, contents, "utf8");
    run(path);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// A release note that passes every checkable rule: title, all four sections, concrete changes,
// and a summary that names a shipped change. Tests break one rule at a time against this.
const VALID_NOTE = [
  "# Release: persistence fix for the Todo list",
  "",
  "## Summary",
  "Tasks now survive a page refresh; the empty-write path in taskStore is fixed.",
  "",
  "## Changes Made",
  "- Guarded the serialize step so an empty task list no longer overwrites stored tasks.",
  "",
  "## Deferred",
  "Reworking the load path is deferred to a follow-up.",
  "",
  "## Open questions",
  "Should a migration backfill tasks lost during the regression window?",
  "",
].join("\n");

function stderrLogs(stderr: string): Array<Record<string, unknown>> {
  return stderr
    .split("\n")
    .filter((line) => line.trim().length > 0)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

// --- Canonical cases -------------------------------------------------------------------

test("canonical failing sample names both content failures", () => {
  const note = join(REPO_ROOT, "artifacts", "generated", "pr-summary.md");
  const { status, stdout } = runValidator(note);

  assert.equal(status, 1);
  assert.equal(
    stdout,
    "Release note validation failed.\n\n" +
      "Missing required content:\n" +
      "- Changes Made: no concrete changes listed\n" +
      DISALLOWED_PLACEHOLDER +
      "\n\n" +
      "Next permitted step:\n" +
      "Revise the release note using the available evidence.\n",
  );
});

test("a fully valid release note passes", () => {
  withNote(VALID_NOTE, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 0);
    assert.equal(stdout, "Release note validation passed.\n");
  });
});

// --- Required structure ----------------------------------------------------------------

test("a release note with no level-one title fails", () => {
  const noTitle = VALID_NOTE.replace("# Release: persistence fix for the Todo list", "");
  withNote(noTitle, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Title: missing level-one release title/);
  });
});

test("a missing required section is named", () => {
  const missing = VALID_NOTE.split("\n## Deferred")[0] + "\n";
  withNote(missing, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Deferred: section is missing/);
  });
});

// --- Content rules ---------------------------------------------------------------------

test("a dash-only Changes Made section fails", () => {
  const dashed = VALID_NOTE.replace(
    "- Guarded the serialize step so an empty task list no longer overwrites stored tasks.",
    "—",
  );
  withNote(dashed, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Changes Made: no concrete changes listed/);
  });
});

test("the disallowed Summary placeholder fails every run", () => {
  const placeholder = VALID_NOTE.replace(
    "Tasks now survive a page refresh; the empty-write path in taskStore is fixed.",
    "Not specified — add context here.",
  );
  withNote(placeholder, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.ok(stdout.includes(DISALLOWED_PLACEHOLDER));
  });
});

test("a dash-only Summary fails as no shipped change", () => {
  const dashed = VALID_NOTE.replace(
    "Tasks now survive a page refresh; the empty-write path in taskStore is fixed.",
    "—",
  );
  withNote(dashed, (path) => {
    const { status, stdout } = runValidator(path);
    assert.equal(status, 1);
    assert.match(stdout, /- Summary: describes no shipped change/);
  });
});

// --- Observation ordering (Changes Made before Summary, matching the ticket twin) ------

test("Changes Made is reported before Summary", () => {
  const note = join(REPO_ROOT, "artifacts", "generated", "pr-summary.md");
  const { stdout } = runValidator(note);
  assert.ok(stdout.indexOf("- Changes Made:") < stdout.indexOf("- Summary:"));
});

// --- Stderr: Kamori-shaped structured logs --------------------------------------------

test("a failing run writes a started + failed Kamori log pair to stderr", () => {
  const note = join(REPO_ROOT, "artifacts", "generated", "pr-summary.md");
  const { stderr } = runValidator(note);
  const logs = stderrLogs(stderr);

  assert.equal(logs.length, 2);
  for (const entry of logs) {
    // The audited Kamori envelope: service / level / message / trace_id, fields spread FLAT.
    assert.equal(entry.service, "release-note-validator");
    assert.ok("level" in entry && "message" in entry && "trace_id" in entry);
    assert.ok(!("details" in entry), "no `details` wrapper — fields are flat (audited format)");
  }
  assert.equal(logs[0].trace_id, logs[1].trace_id, "both lines share one per-run trace_id");
  assert.equal(logs[0].message, "release note validation started");
  assert.equal(logs[1].level, "warn");
  assert.equal(logs[1].message, "release note validation failed");
  assert.ok(Array.isArray(logs[1].problems), "problems is a flat top-level field");
});

test("a passing run finishes with an info 'release note validation passed' log", () => {
  withNote(VALID_NOTE, (path) => {
    const { stderr } = runValidator(path);
    const logs = stderrLogs(stderr);
    assert.equal(logs.at(-1)?.level, "info");
    assert.equal(logs.at(-1)?.message, "release note validation passed");
  });
});

// --- Usage / read failures -------------------------------------------------------------

test("no argument exits 2 with a usage message", () => {
  const result = spawnSync(process.execPath, [VALIDATOR], { encoding: "utf8" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage: node check-required-release-note-fields\.ts <release-note\.md>/);
});

test("an unreadable release-note path exits 2 with a located message", () => {
  const { status, stderr } = runValidator(join(REPO_ROOT, "artifacts", "generated", "does-not-exist.md"));
  assert.equal(status, 2);
  assert.match(stderr, /Could not read release note at /);
});
