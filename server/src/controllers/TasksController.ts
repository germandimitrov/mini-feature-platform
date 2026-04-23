import { NextFunction, Request, Response } from 'express'
import {
  CreateTaskSchema,
  UpdateTaskStatusSchema,
} from '../validations/schemas'
import { TaskService } from '../services/TaskService'

export class TaskController {
  private taskService: TaskService
  constructor() {
    this.taskService = new TaskService()
  }

  // POST /tasks
  createTask = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, project_id } = CreateTaskSchema.parse(req).body
      const result = await this.taskService.createTask(title, project_id)

      res.status(201).json(result)
    } catch (error) {
      next(error)
    }
  }

  // GET /projects/:projectId/tasks
  listTasksByProject = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const { projectId } = req.params

      const result = await this.taskService.listByProject(projectId as string)
      res.json(result)
    } catch (error) {
      next(error)
    }
  }

  // PATCH /tasks/:id/status
  updateStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = UpdateTaskStatusSchema.parse(req).params
      const { status } = UpdateTaskStatusSchema.parse(req).body

      const result = await this.taskService.updateStatus(id, status)
      res.json(result)
    } catch (error) {
      next(error)
    }
  }
}
