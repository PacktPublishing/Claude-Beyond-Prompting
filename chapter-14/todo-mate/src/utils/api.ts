const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

// The frontend persists tasks in localStorage (see store/taskStore.ts) and
// also mirrors each action to the backend. The mirror call carries the same
// correlation id in the `x-trace-id` header, so the backend logs its events
// (request_received, task_created, tasks_listed) under the same trace_id and
// Kamori can stitch the two services together.

export async function createTaskOnServer(text: string, traceId: string): Promise<void> {
  try {
    await fetch(`${API_URL}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-trace-id": traceId },
      body: JSON.stringify({ text }),
    });
  } catch {
    // Backend unreachable — the frontend still persists to localStorage.
  }
}

export async function listTasksFromServer(traceId: string): Promise<void> {
  try {
    await fetch(`${API_URL}/api/tasks`, {
      headers: { "x-trace-id": traceId },
    });
  } catch {
    // Backend unreachable — ignored; the visible list comes from localStorage.
  }
}
