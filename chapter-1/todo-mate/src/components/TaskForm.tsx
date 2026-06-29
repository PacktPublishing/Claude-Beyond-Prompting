import { useState, type FormEvent } from 'react'

interface Props {
  onAdd: (text: string) => void
}

export function TaskForm({ onAdd }: Props) {
  const [value, setValue] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-form__input"
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New task"
      />
      <button className="task-form__button" type="submit">
        Add
      </button>
    </form>
  )
}
