import { Request, Response, NextFunction } from 'express'
import { tenantContext } from '../context/tenantContext'

export const tenantMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // In a real app, clientId would come from req.user (JWT)
  const clientId = req.headers['x-session-uuid'] as string

  if (!clientId) {
    return res.status(400).json({ error: 'Client ID required' })
  }

  tenantContext.run({ clientId }, () => {
    next()
  })
}
