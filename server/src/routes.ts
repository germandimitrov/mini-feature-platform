import { Router } from 'express'
import { ProjectController } from './controllers/ProjectsController'
import { TaskController } from './controllers/TasksController'

export function apiRouter() {
  const router = Router()

  const projectCtrl = new ProjectController()
  const taskCtrl = new TaskController()

  router.post('/projects', projectCtrl.createProject)
  router.get('/projects', projectCtrl.listProjects)

  router.post('/tasks', taskCtrl.createTask)
  router.get('/projects/:projectId/tasks', taskCtrl.listTasksByProject)
  router.patch('/tasks/:id/status', taskCtrl.updateStatus)

  return router
}
