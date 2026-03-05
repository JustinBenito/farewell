import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'
import path from 'path'

// Create SQLite database file in local directory
const sqlite = new Database(path.join(process.cwd(), 'local.db'))

// Create Drizzle instance
export const db = drizzle(sqlite, { schema })

// For Cloudflare D1 in production, you would use:
// import { drizzle } from 'drizzle-orm/d1'
// export const db = drizzle(env.DB, { schema })
