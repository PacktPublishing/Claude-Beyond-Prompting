# Bug Reproduction Guide

Use this workflow when a bug report needs to be turned into a clear, step-by-step
reproduction guide that another developer or tester can follow.

Use it when:
The user provides a bug report, symptom description, console logs, or reproduction
notes and asks how to reliably reproduce the bug.

Don't use it when:
The user wants the bug diagnosed or fixed. The output is a reproduction guide, not
a root-cause analysis. Use `bug-triage-from-evidence` for triage after the bug
is reproducible.

Expected output:
A structured reproduction guide with environment and preconditions, numbered
reproduction steps, expected behaviour, observed behaviour, and a note on what
evidence the guide is based on.

Related files:

- `WORKFLOW.md`
- `tests/`
- `maintenance/`
