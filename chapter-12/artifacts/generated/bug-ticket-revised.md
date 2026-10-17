# Bug: Todo list does not persist after refresh

## Summary

Tasks added in the Todo app appear in the list but are gone after the page reloads.

## Expected behavior

A task added before a refresh should still appear in the list after the page reloads.

## Evidence

Kamori log excerpt (trace_id trc_51y8un):

{ "service": "todo-web", "level": "warn", "message": "[todo:persist] skipped write because serialized task list was empty", "trace_id": "trc_51y8un" }
{ "service": "todo-web", "level": "info", "message": "[todo:init] loaded tasks from localStorage", "trace_id": "trc_51y8un", "count": 0 }

## Open questions

Why was the serialized task list empty at save time? The root cause is still unconfirmed.
