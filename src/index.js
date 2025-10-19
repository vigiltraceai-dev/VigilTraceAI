import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'

import apiRoutes from './routes/api.js'
import { apiKeyGuard } from './middleware/auth.js'

const app = express()
app.use(helmet())
app.use(cors({ origin: true }))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('tiny'))

const limiter = rateLimit({ windowMs: 60 * 1000, max: 120 })
app.use(limiter)

app.get('/health', (req, res) => res.json({ ok: true, uptime: process.uptime() }))
app.use('/v1', apiKeyGuard, apiRoutes)

const port = process.env.PORT || 8080
app.listen(port, () => console.log(`VigilTrace API (Cloud Run) listening on :${port}`))
