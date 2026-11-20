import { ENV_SCHEMA } from '@common/utilities/types/schemas';
import z from 'zod';

export type EnvConfig = z.infer<typeof ENV_SCHEMA>;
