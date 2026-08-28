> Investigate why an added ToDo Mate task disappears after a page reload.
> Inspect the repository and use the available evidence.
> Don't modify the code yet.

⏺ I'll investigate this without modifying code. Let me inspect the persistence layer and gather Kamori evidence in parallel.

Read 1 file, listed 1 directory (ctrl+o to expand)

-- snip --

⏺ The hook confirms the mechanism. Let me pull runtime evidence from Kamori to confirm what actually happens at reload — specifically the write_key vs read_key and whether the read key still holds data.  
-- snip --

⏺ kamori - search_logs (MCP)(query: "storage_write OR storage_read OR page_refresh", limit: 40)
⎿ {
"service": "todo-web",
"level": "info",
"message": "storage_read",
"trace_id": "trc_51y8un",
"read_key": "tasks",
"item_count": 0,
"mapped_text_missing": 0,
"status": "empty",
"received_at": "2025-09-28T02:00:42.418Z"
}

-- snip --

Called kamori (ctrl+o to expand)

⏺ Root cause

saveTasks and loadTasks use two different localStorage keys. Writes land in
"todo-items"; reads come from "tasks".
A task therefore never persisted to the key the reload reads back — so after
a refresh, the app shows the initial state, and a task you added disappears.

src/store/taskStore.ts:

const WRITE_KEY = "todo-items"; // saveTasks writes here (taskStore.ts:14, :19)
const READ_KEY = "tasks"; // loadTasks reads here (taskStore.ts:15, :29)

-- snip --
