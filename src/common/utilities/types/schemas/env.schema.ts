import z from 'zod';

export const ENV_SCHEMA = z.object({
  NODE_ENV: z
    .enum(['development', 'staging', 'production'])
    .default('development'),
  BASE_URL: z.string().default('http://localhost:3000'),
  WEBSITE_BASE_URL: z.string().default('http://localhost:4000'),
  WEBSITE_VERIFICATION_LINK_PATH: z
    .string()
    .default('auth/otp/verify-with-token'),

  DATABASE_HOST: z.string().default('localhost'),
  DATABASE_PORT: z.coerce.number().default(5432),
  DATABASE_NAME: z.coerce.string().default('al-furqan-db'),
  DATABASE_USER: z.coerce.string().default('postgres'),
  DATABASE_PASSWORD: z.coerce.string(),

  SUPABASE_DOMAIN: z.url(),
  SUPABASE_PUBLISHABLE_KEY: z.string(),
  SUPABASE_SECRET_KEY: z.string(),
  SUPABASE_STORAGE_BUCKET_NAME: z.string(),

  EMAIL_HOST: z.string().default('localhost'),
  EMAIL_PORT: z.coerce.number().default(1025),
  EMAIL_USER: z.coerce.string().default('no-reply@alfurqan.dev'),
  EMAIL_PASSWORD: z.coerce.string(),
  EMAIL_REJECT_UNAUTHORIZED: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true'),

  JWT_VERIFICATION_URL_SECRET: z
    .string()
    .default('kqNy4H1YjLRm2ppxgVrB1szjkmdZuQeCmOPbTu6MSDY='),
  JWT_ACCESS_TOKEN_SECRET: z
    .string()
    .default('O3bK7nmbPvzpvdE1T9Ugo6Q6f1ehBJG2uuXpmIqcSYY=='),
  JWT_REFRESH_TOKEN_SECRET: z
    .string()
    .default('a/4JEL0KlCCVwAxHE6SDw74eyiwPv2fp7iw4/F1QsDQ=='),

  GOOGLE_OAUTH2_CLIENT_ID: z.string(),
  GOOGLE_OAUTH2_CLIENT_SECRET: z.string(),
  GOOGLE_OAUTH2_CALLBACK_URL: z.string(),

  POSTMAN_API_KEY: z.string().default('0000'),
  POSTMAN_SPEC_ID: z.string().default('0000'),
  POSTMAN_SPEC_FILE_PATH: z.string().default('0000'),
});
