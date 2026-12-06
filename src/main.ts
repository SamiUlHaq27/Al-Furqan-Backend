process.env.TZ = 'UTC';

import { NestFactory } from '@nestjs/core';
import {
  INestApplication,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { getSwaggerConfig } from '@common/configs';
import { AppModule } from './app.module';
import { AppConstants } from '@common/classes';

async function configure(app: INestApplication) {
  AppConstants.ROOT_DIR = import.meta.dirname;

  app.enableVersioning({
    type: VersioningType.HEADER,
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
