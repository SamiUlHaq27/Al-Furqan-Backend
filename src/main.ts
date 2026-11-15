process.env.TZ = 'UTC';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import {
  INestApplication,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { getSwaggerConfig } from '@common/configs';
import { AppConstants } from '@common/classes/app.class.js';

async function configure(app: INestApplication) {
  AppConstants.ROOT_DIR = import.meta.dirname;

  app.enableVersioning({
    type: VersioningType.HEADER,
    defaultVersion: '0.1',
    header: 'x-api-version',
  });
  app.setGlobalPrefix('api');

  app.useSecurityHeaders();

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  SwaggerModule.setup('docs', app, () =>
    SwaggerModule.createDocument(app, getSwaggerConfig()),
  );
}

async function bootstrap() {
  /* --------------------------------------------- */
  const app = await NestFactory.create(AppModule);

  await configure(app);

  await app.listen(process.env.PORT ?? 3000);
  /* --------------------------------------------- */
}
await bootstrap();
