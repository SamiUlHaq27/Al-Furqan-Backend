import { Injectable } from '@nestjs/common';
import { AppConstants } from '@common/classes';
import { existsSync } from 'fs';
import { join as joinPath } from 'path';
import { readFile } from 'fs/promises';

@Injectable()
export class AppService {
  async getHello(): Promise<string> {
    const path = joinPath(
      AppConstants.ROOT_DIR,
      'static',
      'pages',
      'home.html',
    );
    if (existsSync(path)) {
      const page = await readFile(path);
      return page?.toString();
    } else {
      return 'Hello World!';
    }
  }
}
