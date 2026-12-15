export async function up(db) {
  await db.createCollection('users')
  await db.collection('users').createIndex({ email: 1 }, { unique: true })
}

export async function down(db) {
  await db.collection('users').drop()
}
