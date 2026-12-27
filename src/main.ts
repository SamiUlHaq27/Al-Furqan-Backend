process.env.TZ = 'UTC';

import { NestFactory } from '@nestjs/core';
import {
  INestApplication,
  Logger,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { getSwaggerConfig } from '@common/configs';
import { AppModule } from './app.module';
import { AppConstants } from '@common/classes';
import { syncWithPostman } from '@common/utilities';

const logger = new Logger('MAIN');

async function configure(app: INestApplication) {
  AppConstants.ROOT_DIR = import.meta.dirname;
  app.enableVersioning({
    type: VersioningType.HEADER,
    header: 'x-api-version',
  });
  app.setGlobalPrefix('api');

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  if (process.env.NODE_ENV === 'development') {
    const document = SwaggerModule.createDocument(app, getSwaggerConfig(), {
      operationIdFactory: (controllerKey: string, methodKey: string) =>
        methodKey.charAt(0).toUpperCase() + methodKey.slice(1),
    });
    SwaggerModule.setup('docs', app, document);
    syncWithPostman(document);
  } else {
    app.useSecurityHeaders();

    app.enableCsrfProtection();

    app.enableCors({});
  }
}

async function bootstrap() {
  /* --------------------------------------------- */
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT ?? 3000;

  await configure(app);

  await app.listen(port);
  /* --------------------------------------------- */
  logger.log(`Running in ${process.env.NODE_ENV} environment at port ${port}`);
}
await bootstrap();
