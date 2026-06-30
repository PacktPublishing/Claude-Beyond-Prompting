import type { Task, FilterState } from "../types";
import { TaskItem } from "./TaskItem";
import { EmptyState } from "./EmptyState";

interface Props {
  tasks: Task[] | null;
  filter: FilterState;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, filter, onToggle, onDelete }: Props) {
  return (
    <ul className="task-list" aria-label="Task list">
      {/* BUG: tasks can be null when localStorage is empty.
          Throws: TypeError: Cannot read properties of null (reading 'map') 
      */}
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
      {tasks !== null && tasks.length === 0 && <EmptyState filter={filter} />}
    </ul>
  );
}
