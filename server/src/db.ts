import dotenv from 'dotenv';
import { Pool } from 'pg';
import {runner} from 'node-pg-migrate';


dotenv.config();

export const pool = new Pool({
  // connectionString: process.env.DATABASE_URL,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
  max: 20,
  idleTimeoutMillis: 30000,
});



async function runMigrations() {
  await runner({
    databaseUrl: pool, // Accepts string or config object
    dir: 'migrations',
    direction: 'up',
    migrationsTable: 'pgmigrations',
  });
}

runMigrations().catch(console.error);


export const query = (text: string, params?: any[]) => pool.query(text, params);