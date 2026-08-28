import type { Task, FilterState } from "../types";
import { logger } from "../utils/logger";

// The persistence bug the agent investigates in this chapter lives here.
// It has two faults, neither obvious from the "tasks vanish on refresh" symptom:
//   1. Key mismatch    — saveTasks writes WRITE_KEY ("todo-items"),
//                        loadTasks reads READ_KEY ("tasks"). The refresh reads an
//                        empty key, so every task disappears.
//   2. Property mismatch — loadTasks maps item.title, but saved tasks carry .text,
//                        so once the key is corrected the loaded rows have no text.
// The Kamori storage_write / storage_read events carry write_key, read_key,
// item_count and mapped_text_missing so a connected investigation can localize
// both faults from runtime evidence rather than guessing from the source.
const WRITE_KEY = "todo-items";
const READ_KEY = "tasks";
const FILTER_KEY = "filter";

export function saveTasks(tasks: Task[], traceId?: string): void {
  localStorage.setItem(WRITE_KEY, JSON.stringify(tasks));
  logger.info("storage_write", {
    trace_id: traceId,
    write_key: WRITE_KEY,
    item_count: tasks.length,
    status: "success",
  });
}

export function loadTasks(traceId?: string): Task[] {
  const raw = localStorage.getItem(READ_KEY);
  if (!raw) {
    logger.info("storage_read", {
      trace_id: traceId,
      read_key: READ_KEY,
      item_count: 0,
      mapped_text_missing: 0,
      status: "empty",
    });
    return [];
  }
  const parsed = JSON.parse(raw) as Array<Record<string, unknown>>;
  const loaded = parsed.map((item) => ({
    id: item.id,
    text: item.title, // fault 2: stored tasks carry `text`, not `title`
    completed: item.completed,
  })) as Task[];
  const mappedTextMissing = loaded.filter((t) => t.text === undefined).length;
  logger.info("storage_read", {
    trace_id: traceId,
    read_key: READ_KEY,
    item_count: parsed.length,
    mapped_text_missing: mappedTextMissing,
    status: "success",
  });
  return loaded;
}

export function saveFilter(filter: FilterState): void {
  localStorage.setItem(FILTER_KEY, filter);
}

export function loadFilter(): FilterState {
  const raw = localStorage.getItem(FILTER_KEY);
  if (!raw) return "all";
  return raw as FilterState;
}
