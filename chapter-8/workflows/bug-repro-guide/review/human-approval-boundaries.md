# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| Produce a reproduction guide with preconditions and numbered steps | Mark a step as uncertain when the triggering action is not clear from the evidence | Confirm uncertain steps before using the guide as a test baseline |
| Separate expected behaviour from observed behaviour | Ask for the environment details or specific triggering action when missing | Assign severity or user impact |
| Note what evidence the guide is based on | Suggest the smallest additional input needed to confirm an uncertain step | File or close a bug ticket |
| Mark steps that require confirmation | Note when the supplied evidence is insufficient to produce a reliable guide | Decide whether to investigate or defer the bug |
