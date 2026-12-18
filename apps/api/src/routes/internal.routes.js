import { Router } from 'express'
import { internalAuth } from '../middlewares/internalAuth.js'
import { validate } from '../middlewares/validate.js'
import { signInSchema } from '../validators/auth.validator.js'
import { signIn } from '../controllers/auth.controller.js'

const router = Router()

router.use(internalAuth)
router.post('/auth/sign-in', validate(signInSchema), signIn)

export default router