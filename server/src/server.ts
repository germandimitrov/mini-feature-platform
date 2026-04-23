import dotenv from 'dotenv'
import express, { Request, Response } from 'express'
import { apiRouter } from './routes'
import cors from 'cors'
import { tenantMiddleware } from './middleware/tenantMiddleware'
dotenv.config()

const app = express()

app.use(
  cors({
    origin: 'http://localhost:5173',
    allowedHeaders: ['Content-Type', 'X-Session-UUID'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  }),
)

app.use(express.json())
app.use(tenantMiddleware)

app.use('/api', apiRouter())

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
