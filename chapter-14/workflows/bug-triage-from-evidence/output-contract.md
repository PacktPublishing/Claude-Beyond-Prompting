# Bug Ticket Output Contract

A bug ticket follows the structure defined in
`.claude/skills/bug-ticket-from-logs/templates/bug-ticket.md`.

A valid-enough bug ticket must include:

- A level-one bug title
- Summary
- Expected behavior
- Evidence
- Open questions

The Expected behavior section must describe a specific outcome.
Where the evidence does not support one, write `needs confirmation`.
It must not contain `The application should work normally.`

The Evidence section must contain a log excerpt, trace ID, or another
explicit evidence reference. A dash doesn't count as evidence, and neither
does `Not provided`. When no evidence exists, the ticket is not ready to
move forward, and a human must supply it.

Where the Reproduction notes are unverified, write
`Reproduction steps are not yet confirmed.`

Open questions must not be `None` while the Suspected area is still a
hypothesis or the root cause is unconfirmed.

If information is unavailable and the template defines no specific wording,
write `Not provided`.
