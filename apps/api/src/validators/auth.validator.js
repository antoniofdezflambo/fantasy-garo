import { z } from 'zod'

export const signInSchema = {
  body: z.object({
    email: z.email(),
    name: z.string().max(100).optional(),
    image: z.string().optional(),
  }),
}