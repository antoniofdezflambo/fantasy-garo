import { env } from '../config/env.js'
import { HttpError } from '../utils/httpError.js'
import crypto from 'crypto'

export function internalAuth(req, res, next) {
  // TODO: leer la cabecera x-internal-key
  const internalKey = req.headers['x-internal-key']
  
  if (!internalKey || !env.internalApiKey || internalKey.length !== env.internalApiKey.length) {
    return next(new HttpError(401, 'Unauthorized'))
  } else if (!crypto.timingSafeEqual(Buffer.from(internalKey), Buffer.from(env.internalApiKey))) {
    return next(new HttpError(401, 'Unauthorized'))
  } else {
    next()
  }
}