import { logger } from '../config/logger.js'
import { env } from '../config/env.js'

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  logger.error(err)
  const status = err.status || 500

  if (status >= 500) {
    logger.error({ err }, 'Unhandled error')
  }

  const message =
    status >= 500 && env.nodeEnv === 'production'
      ? 'Internal Server Error'
      : err.message

  res.status(status).json({ error: message })
}
