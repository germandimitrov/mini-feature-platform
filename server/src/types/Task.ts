export interface Task {
  id: string
  title: string
  status: TaskStatus
}

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
}
