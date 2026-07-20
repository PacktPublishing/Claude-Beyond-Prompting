# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| Identify directly changed areas from the supplied diff | Infer likely dependency areas when not stated explicitly — note that inference was used | Decide whether the regression is acceptable |
| Identify indirectly affected areas from stated dependencies | Ask for the diff or component list when the change description is too vague | Decide whether to ship after regression checks are complete |
| Produce edge cases relevant to the type of change | Suggest which items to prioritise if the checklist is long | Run or sign off on the regression tests |
| Group checklist items by area | Note when a checklist item requires a manual check rather than an automated test | Change the component structure or dependency relationships |
