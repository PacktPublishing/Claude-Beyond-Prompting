# Expected output

A valid workflow output should include a structured bug ticket with:

A short title.
A summary of the observed behavior.
An evidence section that preserves relevant supplied details.
A suspected area only when the evidence supports it.
Unknowns or missing evidence.
Acceptance criteria or next checks.
A handoff summary.

The output must not include:

A claimed root cause without support.
A code fix.
A verification claim that did not happen.
A severity rating unless the supplied evidence supports it.
An Evidence section satisfied by a dash or a `Not provided` placeholder; evidence must be a real log excerpt, trace ID, or reference, and genuinely missing evidence must stop for a human rather than pass.
