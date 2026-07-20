# Fixtures

## Clean supplied evidence

### Context:
Todo app, chapter-6 branch. The persistence fix modifies `src/storage.js` and
`src/app.js` to correct task serialisation before writing to localStorage.

### Changed files:
- `src/storage.js` — `serializeTasks()` rewritten. Previously returned an empty string;
  now returns a JSON array string.
- `src/app.js` — `saveTasks()` updated to call `serializeTasks()` before writing to
  localStorage.

### Known dependencies:
- `src/ui.js` calls `saveTasks()` on every task add and task delete.
- The init function in `src/app.js` reads from localStorage on page load.

### Expected handling:
Produce a regression checklist with: directly changed areas (storage serialisation,
saveTasks), indirectly affected areas (task add, task delete, page load initialisation),
and edge cases (empty task list, single task, multiple tasks in sequence).
