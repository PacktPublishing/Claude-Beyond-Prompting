# Scope note

This workflow turns a supplied bug report, symptom description, or console logs into
a structured step-by-step reproduction guide.

Use it for:

- Making a reported bug reliably reproducible from a fresh state.
- Establishing the reproduction steps before investigation begins.

Don't use it for:

- Bug triage or root-cause analysis (use `bug-triage-from-evidence` after the bug
  is reproducible).
- Fixing the bug (the reproduction guide establishes the behaviour; the fix is
  a separate step).
