import type { Task, FilterState } from '../types'
import { TaskItem } from './TaskItem'
import { EmptyState } from './EmptyState'

interface Props {
  tasks: Task[]
  filter: FilterState
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskList({ tasks, filter, onToggle, onDelete }: Props) {
  return (
    <ul className="task-list" aria-label="Task list">
      {(tasks ?? []).map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
      {tasks.length === 0 && <EmptyState filter={filter} />}
    </ul>
  )
}
