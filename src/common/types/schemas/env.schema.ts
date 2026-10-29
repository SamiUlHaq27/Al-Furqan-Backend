import z from 'zod';

export const ENV_SCHEMA = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test', 'provision'])
    .default('development'),

  DATABASE_HOST: z.url().default('localhost'),
  DATABASE_PORT: z.coerce.number().default(5432),
  DATABASE_NAME: z.coerce.string().default('al-furqan-db'),
  DATABASE_USER: z.coerce.string().default('postgres'),
  DATABASE_PASSWORD: z.coerce.string(),
});
