import { TaskStatus, type Task } from '../../../server/src/types/Task.ts'
import type { Project } from '../types/Project.ts'

const API_URL = 'http://localhost:3000/api'
// fake session with clinetId
const SESSION_UUID = '44bc9b1d-e43f-4017-973f-bf4e43374f16'

export const projectService = {
  async apiRequest(url: string, method: string = 'GET', body?: any) {
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Session-UUID': SESSION_UUID,
      },
    }

    if (body) {
      options.body = JSON.stringify(body)
    }

    const res = await fetch(url, options)

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(
        errorData.message || `Request failed with status ${res.status}`,
      )
    }

    return res.json()
  },

  async fetchAll(): Promise<Project[]> {
    return await this.apiRequest(`${API_URL}/projects`)
  },

  async fetchTasks(projectId: string | number): Promise<Task[]> {
    return await this.apiRequest(`${API_URL}/projects/${projectId}/tasks`)
  },

  async updateTaskStatus(
    taskId: number | string,
    newStatus: TaskStatus,
  ): Promise<Task> {
    return await this.apiRequest(`${API_URL}/tasks/${taskId}/status`, 'PATCH', {
      status: newStatus,
    })
  },

  async createTask(projectId: string, title: string): Promise<Task> {
    return await this.apiRequest(`${API_URL}/tasks`, 'POST', {
      project_id: projectId,
      title,
    })
  },

  async createProject(name: string): Promise<Project> {
    return await this.apiRequest(`${API_URL}/projects`, 'POST', { name })
  },
}
