import { MongoClient, type Db } from "mongodb"

const globalForMongo = globalThis as typeof globalThis & {
  _fixmateMongoClient?: Promise<MongoClient>
}

/**
 * Returns the shared FixMate database handle. The client promise is cached on
 * `globalThis` so hot reloads in development don't open a new connection pool.
 */
export async function getDb(): Promise<Db> {
  const uri = process.env.MONGO_DB_CLIENT || process.env.MONGO_CLIENT_URI
  if (!uri) {
    throw new Error("MONGO_DB_CLIENT or MONGO_CLIENT_URI environment variable is not set")
  }

  if (!globalForMongo._fixmateMongoClient) {
    globalForMongo._fixmateMongoClient = new MongoClient(uri).connect()
  }

  const client = await globalForMongo._fixmateMongoClient
  return client.db("bechedaw")
}
