import { EnvConfig } from '@common/utilities/types';

declare global {
  namespace NodeJS {
    interface ProcessEnv extends EnvConfig {}
  }
}
