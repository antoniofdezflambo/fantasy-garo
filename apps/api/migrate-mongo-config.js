try {
  process.loadEnvFile('.env')
} catch {
  // Sin .env: se usan las variables del sistema
}

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is not defined')
}

const config = {
  mongodb: {
    url: process.env.MONGODB_URI,
  },
  migrationsDir: 'migrations',
  changelogCollectionName: 'changelog',
  migrationFileExtension: '.js',
  useFileHash: false,
  moduleSystem: 'esm',
}

export default config
