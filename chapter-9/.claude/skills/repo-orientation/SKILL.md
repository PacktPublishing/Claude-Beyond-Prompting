---
name: repo-orientation
description: Produces a compact orientation note for a specific task in the current repository. This skill should be used when the user asks to understand, onboard to, or navigate a codebase for a particular task. It should not be used for full architecture documents, codebase summaries, or requests to explain the entire project.
---

## Use case

Use this Skill when the user needs a compact orientation for a specific task in the current project.

The material is the user's task description and the visible repository structure — directory layout, entry points, configuration files, and documentation present in the project. The Skill identifies likely relevant areas and useful files based on that context. It separates what is directly observed from what is inferred. It does not produce a permanent architecture document, summarize the entire codebase, or make claims about areas it has not inspected.

## Scope

This Skill performs one task: it produces a compact, task-scoped orientation note from the visible repository structure.

### Always

Read the overview template before producing output and use it to structure the orientation note.

Separate observed facts from inferences. State what you have read and what you are inferring from visible structure.

Name the areas you did not inspect so the reader knows the boundary of the note.

### Ask first

Ask before expanding the orientation into areas beyond the scope of the current task.

Ask before making claims about ownership, history, or conventions that are not visible in the supplied files.

### Never

Do not produce a full architecture document or a codebase-wide summary.

Do not claim to understand areas you have not read.

Do not make ownership, authorship, or change-history claims without evidence.

Do not fill template sections with invented or assumed content. Leave them blank if the information is not available.

## Supporting knowledge

Before producing the orientation note, read `references/repo-overview-template.md`.

Use that file to structure the output. Fill only the sections relevant to the current task. Leave blank what you have not inspected.

## Matching requests

Use this Skill for requests such as:

- "Help me understand this codebase."
- "Where should I start for this task?"
- "Give me an orientation for working on the auth module."
- "What is the structure of this project?"
- "I need to onboard to this repo — what should I look at first?"

## Nearby requests that do not belong here

Do not use this Skill for requests such as:

- "Write an architecture document for this project."
- "Explain every file in this repo."
- "What is the history of this codebase?"
- "Generate a README for this project."

## Step 1: Read the task context

Identify the user's current task from the request. This scopes every decision that follows. If no task is supplied, ask before proceeding.

## Step 2: Read the overview template

Read `references/repo-overview-template.md` and use it as the output structure.

## Step 3: Identify the visible structure

Read the top-level directory layout and the most likely entry points. Note configuration files, test locations, and documentation if present.

## Step 4: Identify relevant areas for the task

From the visible structure, identify the two to five areas most likely to matter for the current task. Explain briefly why each is relevant.

## Step 5: Identify files to inspect first

Name the two or three files most likely to contain the entry point, interface boundary, or data shape relevant to the task. Do not list files you have not confirmed exist.

## Step 6: Note constraints and what was not covered

Record any visible conventions or patterns that affect the task. Explicitly name the areas you did not inspect.

## Output format

Use the structure from `references/repo-overview-template.md`.

Fill only the sections where you have observed evidence. Mark inferences clearly. Do not omit the "What this orientation does not cover" section.

## Guardrails

Do not claim to understand areas you have not read.

Do not produce a full architecture document or codebase summary in place of a task-scoped orientation note.

Do not invent file paths, module names, or conventions not visible in the supplied evidence.

Do not fill the "Known constraints or patterns" section with guesses. Leave it blank if nothing is directly observable.
