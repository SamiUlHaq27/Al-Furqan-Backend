import { AlsStoreType } from '@common/utilities/types';
import { AsyncLocalStorage } from 'async_hooks';

export const ASYNC_LOCAL_STORAGE = new AsyncLocalStorage<AlsStoreType>();
