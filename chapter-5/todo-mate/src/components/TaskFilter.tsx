import type { FilterState } from '../types'

interface Props {
  current: FilterState
  onChange: (f: FilterState) => void
}

const FILTERS: { label: string; value: FilterState }[] = [
  { label: 'All',       value: 'all' },
  { label: 'Active',    value: 'active' },
  { label: 'Completed', value: 'completed' },
]

export function TaskFilter({ current, onChange }: Props) {
  return (
    <div className="task-filter" role="group" aria-label="Filter tasks">
      {FILTERS.map(f => (
        <button
          key={f.value}
          className={`task-filter__chip${current === f.value ? ' task-filter__chip--active' : ''}`}
          onClick={() => onChange(f.value)}
          aria-pressed={current === f.value}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
