import type { FilterState } from '../types'

interface Props {
  filter: FilterState
}

const MESSAGES: Record<FilterState, string> = {
  all:       'Add a task above to get started.',
  active:    'Nothing left to do.',
  completed: 'No completed tasks yet.',
}

export function EmptyState({ filter }: Props) {
  return (
    <li className="empty-state" role="status">
      {MESSAGES[filter]}
    </li>
  )
}
