import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './db/*.ts',
  out: './supabase/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
    port: 5432,
  },
});
