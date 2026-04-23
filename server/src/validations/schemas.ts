import { z } from 'zod'

// The exact statuses allowed by our DB Enum
export const TaskStatusEnum = z.enum(['todo', 'in_progress', 'done'])

export const CreateProjectSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Project name is required').max(255),
    // clientId: z.uuid('Invalid Client ID format'),
  }),
})

export const CreateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Task title is required'),
    project_id: z.uuid('Invalid Project ID format'),
    // clientId: z.uuid('Invalid Client ID format'),
  }),
})

export const UpdateTaskStatusSchema = z.object({
  params: z.object({
    id: z.uuid('Invalid Task ID format'),
  }),
  body: z.object({
    status: TaskStatusEnum,
    // clientId: z.uuid('Invalid Client ID format'),
  }),
})
