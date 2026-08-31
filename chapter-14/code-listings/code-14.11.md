⏺ Evidence is now fully correlated. Two back-to-back actions tell the whole story:

  Add "buy milk" (trace trc_51y8un) — todo-web writes with write_key: "todo-items",
item_count: 1, success; todo-api confirms task_created.

  Reload immediately after (trace trc_51yc4t) — todo-web storage_read uses read_key:
"tasks", returns item_count: 0, status: "empty"; yet todo-api tasks_listed reports
count: 1. The data was written — the reload just looked in the wrong place.

  Per the pipeline, I must get an independent review before drafting a ticket.
Handing the finding and evidence to the persistence-reviewer subagent.
