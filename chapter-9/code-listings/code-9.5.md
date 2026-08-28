const STORAGE_KEY = "todo-items";

export function saveTasks(tasks: Task[]) {
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function loadTasks(): Task[] {
const raw = localStorage.getItem("tasks");
if (!raw) { return []; }
return JSON.parse(raw).map((item: any) => ({
id: item.id,
text: item.title,
completed: item.completed,
}))
}
