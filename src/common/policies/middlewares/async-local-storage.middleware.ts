import { ASYNC_LOCAL_STORAGE } from '@common/utilities/constants';
import { AlsStoreType } from '@common/utilities/types';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class AsyncLocalStorageMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const store: AlsStoreType = {
      request_id: randomUUID(),
    };
    ASYNC_LOCAL_STORAGE.run(store, () => next());
  }
}
