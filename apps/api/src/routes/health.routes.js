import { Router } from 'express'
import { getHealth } from '../controllers/health.controller.js'
import { validate } from '../middlewares/validate.js'
import { z } from 'zod'
import { objectId } from '../validators/common.js'

const router = Router()

router.get('/', getHealth)

// temporal
router.get(
  '/test/:id',
  validate({ params: z.object({ id: objectId }) }),
  (req, res) => res.json(req.validated),
)

export default router
