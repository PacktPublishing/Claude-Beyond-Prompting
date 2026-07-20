# Commit Message Examples

Use Conventional Commits format: `type(scope): short imperative summary`

Preferred types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`

The summary line must describe what changed, not what the code does in general.  
 Keep it under 72 characters. Use the body for context only when the reason  
 for the change is not obvious from the summary.

## Matching examples

feat(todo): persist task state to localStorage on submit

fix(todo-web): prevent success state when persistence fails

refactor(auth): extract token validation into separate function

test(todo): add coverage for failed persist on form submit

docs(skills): add use case section to bug-ticket-from-logs

## What not to do

update code # too vague, describes nothing  
 fix bug # no scope, no detail  
 feat: added some new stuff # past tense, no scope, vague  
 WIP # not a commit message

## Body usage

Add a body only when the summary cannot carry the reason for the change.

fix(todo-web): prevent success state when persistence fails

The UI called setState before confirming the write completed.  
 Moved the success dispatch to the persistence callback.

Do not repeat the summary in the body. Do not describe the implementation  
 in detail unless the reviewer cannot infer it from the diff.
