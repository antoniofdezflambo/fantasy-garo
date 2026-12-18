import { User } from '../models/user.model.js'

export function upsertByEmail(data) {
  return User.findOneAndUpdate(
    { email: data.email },
    {
      $set: {
        name: data.name,
        image: data.image,
        lastLoginAt: new Date(),
      },
    },
    { upsert: true, new: true },
  )
}

export function findById(id) {
  return User.findOne({ _id: id })
}