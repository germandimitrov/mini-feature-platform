import dotenv from 'dotenv'
import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate'

export const shorthands: ColumnDefinitions | undefined = undefined

dotenv.config()

export async function up(pgm: MigrationBuilder): Promise<void> {
  console.log(process.env.NODE_ENV)
  pgm.sql(`
    INSERT INTO clients (id, name)
    VALUES ('44bc9b1d-e43f-4017-973f-bf4e43374f16', 'Default Development Client')
    ON CONFLICT (id) DO NOTHING;
  `)
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.sql(
    `DELETE FROM clients WHERE id = '44bc9b1d-e43f-4017-973f-bf4e43374f16';`,
  )
}
