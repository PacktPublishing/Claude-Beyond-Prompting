import { useTasks } from "./hooks/useTasks";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { TaskFilter } from "./components/TaskFilter";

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

  return (
    <div className="app">
      <h1 className="wordmark">Todo Mate</h1>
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
