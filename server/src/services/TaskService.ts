import { Pool } from 'pg'
import { pool } from '../db'
import { Task } from '../types/Task'
import { getClientId } from '../context/tenantContext'

export class TaskService {
  private db: Pool
  constructor() {
    this.db = pool
  }

  createTask = async (title: string, projectId: string) => {
    try {
      const result = await this.db.query(
        `INSERT INTO tasks (title, project_id, client_id)
       VALUES ($1, $2, $3) 
       RETURNING id, title, status, created_at AS "createdAt"`,
        [title, projectId, getClientId()],
      )
      return result.rows[0]
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  listByProject = async (projectId: string): Promise<Task[]> => {
    try {
      const result = await this.db.query(
        `SELECT id, title, status, created_at AS "createdAt" 
       FROM tasks 
       WHERE project_id = $1
       ORDER BY created_at ASC`,
        [projectId],
      )
      return result.rows
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  updateStatus = async (taskId: string, status: string) => {
    try {
      const result = await this.db.query(
        `UPDATE tasks SET status = $1 
       WHERE id = $2 AND client_id = $3
       RETURNING id, title, status`,
        [status, taskId, getClientId()],
      )
      return result.rows[0] || null
    } catch (error) {
      console.log(error)
      throw error
    }
  }
}
