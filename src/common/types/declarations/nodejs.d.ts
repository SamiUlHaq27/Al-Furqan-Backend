import { EnvConfig } from '@common/types';

declare global {
  namespace NodeJS {
    interface ProcessEnv extends EnvConfig {}
  }
}
