import { registerSignIn } from '../services/user.service.js'

export async function signIn(req, res) {
  const user = await registerSignIn(req.validated.body)
  return res.status(200).json(user)
}