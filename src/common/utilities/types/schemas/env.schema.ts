import z from 'zod';

export const ENV_SCHEMA = z.object({
  NODE_ENV: z
    .enum(['development', 'staging', 'production'])
    .default('development'),

  DATABASE_HOST: z.string().default('localhost'),
  DATABASE_PORT: z.coerce.number().default(5432),
  DATABASE_NAME: z.coerce.string().default('al-furqan-db'),
  DATABASE_USER: z.coerce.string().default('postgres'),
  DATABASE_PASSWORD: z.coerce.string(),

  SUPABASE_DOMAIN: z.url(),
  SUPABASE_PUBLISHABLE_KEY: z.string(),
  SUPABASE_SECRET_KEY: z.string(),
  SUPABASE_STORAGE_BUCKET_NAME: z.string(),
});
