import { NextFunction, Request, Response } from 'express'
import { CreateProjectSchema } from '../validations/schemas'
import { ProjectService } from '../services/ProjectService'
import { Project } from '../types/Project'

export class ProjectController {
  private projectService: ProjectService

  constructor() {
    this.projectService = new ProjectService()
  }

  test = async (req: Request, res: Response) => {
    res.status(201).json({ msg: 'test' })
  }

  // POST /projects
  createProject = async (req: Request, res: Response) => {
    try {
      const { name } = CreateProjectSchema.parse(req).body

      const result = await this.projectService.createProject({
        name,
      } as Project)
      res.status(201).json(result)
    } catch (error) {
      console.log(error)
    }
  }

  // GET /projects
  listProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.projectService.listProjects()

      res.status(200).json(result.rows)
    } catch (error) {
      next(error)
    }
  }
}
