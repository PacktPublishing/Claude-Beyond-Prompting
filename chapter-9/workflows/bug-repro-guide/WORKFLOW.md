# Bug Reproduction Guide

## Purpose

Use this workflow when a bug report needs to be turned into a clear, step-by-step
reproduction guide that another developer or tester can follow.

## Moment-specific material

For the current ToDo app case, the bug may be the persistence issue on the chapter-6
branch: tasks added in the UI disappear after a page reload. The reproduction guide
makes the bug reliably reproducible from a fresh state.

## Reusable method

The workflow moves from a supplied bug report, symptoms, or log evidence to a
structured reproduction guide with environment setup, preconditions, reproduction
steps, and expected versus observed behaviour.

## Inputs

Supply the bug report, symptom description, console logs, or reproduction notes.
Include any known constraints such as the branch, environment, or browser version.

## Steps

- Identify the preconditions needed to reproduce the bug from the supplied evidence.
- Identify the specific steps that trigger the bug.
- Identify the expected behaviour and the observed behaviour.
- Produce a structured reproduction guide.
- Mark any steps that are uncertain or that require confirmation.

## Checks

- Check that the reproduction steps are specific enough for another person to follow
  without additional context.
- Check that the expected and observed behaviour are clearly separated.
- Check that nothing is invented: all steps must be traceable to the supplied evidence.

## Decisions

- Decide which details from the bug report are essential to the reproduction steps
  and which are background context.
- Decide whether the supplied evidence is sufficient to produce a reliable
  reproduction guide or whether key steps are missing.

## Outputs

Produce a structured reproduction guide with: environment and preconditions,
numbered reproduction steps, expected behaviour, observed behaviour, and a note on
what evidence the guide is based on.

## Boundary

Do not diagnose the root cause, suggest a fix, or assign severity. The reproduction
guide establishes the reproducible behaviour; investigation and repair are separate
steps.

## Defaults and decision rules

Use this workflow when the request asks for a reproduction guide, reproduction steps,
or a way to reliably trigger a reported bug.

When steps are uncertain, mark them clearly rather than inventing a plausible sequence.
A reproduction guide with marked uncertainty is more useful than one that appears
complete but is partly invented.

## Safe fallbacks

If the supplied evidence is too sparse to produce a reliable reproduction guide,
say what is missing and ask for the smallest useful additional input: the specific
action that triggers the bug, the environment, or the observed error message.

## How to use this workflow

Supply the bug report, symptom description, or console logs. Ask Claude to use this
workflow by name.

Expect a reproduction guide, not a root-cause analysis. The output establishes how
to reproduce the bug; investigation is a separate step and belongs in the
bug-triage-from-evidence workflow.
