## Validate the generated ticket

Run:

$ node workflows/bug-triage-from-evidence/check-required-ticket-fields.ts artifacts/generated/bug-ticket.md

If validation passes:

- Continue to human review.

If validation fails:

- Read the validation output.
- Revise the ticket once using only supplied evidence.
- Don’t invent missing evidence.
- Write `Not provided` where the evidence doesn’t support an answer.
- Run validation once more.

If validation still fails:

- Stop and ask the human for the missing information.
