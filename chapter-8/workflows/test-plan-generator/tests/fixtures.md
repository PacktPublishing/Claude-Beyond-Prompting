# Fixtures

## Clean supplied evidence

### Context:
Todo app, chapter-6 branch. The persistence fix changes how tasks are serialised before
being written to localStorage. The bug was that `serializeTasks()` produced an empty
string instead of a JSON array when tasks were present.

### PR description:
Fix task persistence: serialise the task list correctly before writing to localStorage.

Changed files:
- `src/storage.js` — `serializeTasks()` now returns a JSON array string instead of an
  empty string when tasks are present.
- `src/app.js` — `saveTasks()` now calls `serializeTasks()` before writing.

### Acceptance criteria:
1. A task added in the UI persists after a page reload.
2. Multiple tasks added in sequence all persist after a page reload.
3. An empty task list does not write invalid data to localStorage.

### Expected handling:
Produce a test plan that covers each acceptance criterion with specific unit and
integration test cases. Flag that Safari localStorage behaviour is not covered by the
supplied criteria and mark it as an area of uncertain coverage.
