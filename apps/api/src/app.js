import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import pinoHttp from 'pino-http'

import { env } from './config/env.js'
import { logger } from './config/logger.js'

import { generalLimiter } from './middlewares/rateLimiter.js'
import { notFound } from './middlewares/notFound.js'
import { errorHandler } from './middlewares/errorHandler.js'

import healthRoutes from './routes/health.routes.js'
import internalRoutes from './routes/internal.routes.js'

const app = express()

app.use(pinoHttp({ logger }))
app.use(helmet())
app.use(cors({ origin: env.corsOrigin }))
app.use(generalLimiter)
app.use(express.json())

app.use('/health', healthRoutes)
app.use('/internal', internalRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
