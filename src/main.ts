process.env.TZ = 'UTC';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import {
  INestApplication,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';

async function configure(app: INestApplication) {
  app.enableVersioning({
    type: VersioningType.HEADER,
    defaultVersion: '0.1',
    header: 'x-api-version',
  });

  app.useSecurityHeaders();

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
}

async function bootstrap() {
  /* --------------------------------------------- */
  const app = await NestFactory.create(AppModule);

  await configure(app);

  await app.listen(process.env.PORT ?? 3000);
  /* --------------------------------------------- */
}
await bootstrap();
