import { Pool } from 'pg'
import { pool } from '../db'
import { getClientId } from '../context/tenantContext'

export class ProjectService {
  private db: Pool
  constructor() {
    this.db = pool
  }

  createProject = async (project: { name: string }) => {
    const result = await this.db.query(
      `INSERT INTO projects (name, client_id) VALUES ($1, $2) RETURNING *`,
      [project.name, getClientId()],
    )
    return result.rows[0]
  }

  listProjects = async () => {
    try {
      const result = await this.db.query(
        `SELECT id, name, created_at AS "createdAt" 
       FROM projects 
       WHERE client_id = $1 
       ORDER BY created_at DESC`,
        [getClientId()],
      )
      return result
    } catch (error) {
      console.log(error)
      throw error
    }
  }
}
