export interface Task {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export type FilterState = 'all' | 'active' | 'completed'
