import * as userRepository from '../repositories/user.repository.js'

export async function registerSignIn({ email, name, image }) {
  return userRepository.upsertByEmail({ email, name, image })
}