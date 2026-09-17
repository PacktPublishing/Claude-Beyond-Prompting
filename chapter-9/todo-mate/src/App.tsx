import { useEffect } from "react";
import { useTasks } from "./hooks/useTasks";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { TaskFilter } from "./components/TaskFilter";
import { logger } from "./utils/logger";

export function App() {
  const {
    filtered,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    activeCount,
  } = useTasks();

  // Records what the user actually saw — the final event in the Code 9.3 trace.
  useEffect(() => {
    logger.info("task_list_rendered", { item_count: filtered.length });
  }, [filtered.length]);

  return (
    <div className="app">
      <h1 className="wordmark">ToDo Mate</h1>
      <TaskForm onAdd={addTask} />
      <TaskFilter current={filter} onChange={setFilter} />
      <TaskList
        tasks={filtered}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
      {activeCount > 0 && (
        <p className="footer">
          {activeCount} item{activeCount !== 1 ? "s" : ""} left
        </p>
      )}
    </div>
  );
}
