# Bug: Completed tasks vanish after reload (storage key mismatch)

## Summary

Tasks written during a session disappear after a page reload. Writes land on the localStorage key `todo-items` while reads use the key `tasks`, so a refresh reads an empty key and the list renders empty.

## Expected behavior

After toggling or adding a task and reloading the page, the task list should show the same tasks that were present before the reload. Reads and writes must use the same storage key.

## Evidence

Kamori trace `trc_51y8un` — `storage_write write_key="todo-items" item_count=5 status=success`.
Kamori trace `trc_51yc4t` — `storage_read read_key="tasks" item_count=0 status=empty` on the reload.
Repository: `todo-mate/src/store/taskStore.ts` writes to `todo-items` but reads from `tasks`.

## Open questions

Should the read key be aligned to `todo-items`, or should both be replaced by a single shared constant to prevent recurrence?
