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
import { apiReference } from '@scalar/nestjs-api-reference';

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
    // app.use(
    //   '/docs',
    //   helmet({
    //     crossOriginEmbedderPolicy: false,
    //     contentSecurityPolicy: {
    //       directives: {
    //         defaultSrc: ["'self'"],
    //         scriptSrc: [
    //           "'self'",
    //           "'unsafe-inline'",
    //           'https://cdn.jsdelivr.net',
    //         ],
    //         styleSrc: [
    //           "'self'",
    //           "'unsafe-inline'",
    //           'https://cdn.jsdelivr.net',
    //           'https://googleapis.com',
    //         ],
    //         fontSrc: [
    //           "'self'",
    //           'https://gstatic.com',
    //           'https://scalar.com',
    //           'data:',
    //         ],
    //         imgSrc: ["'self'", 'data:', 'https://cdn.jsdelivr.net'],
    //         connectSrc: ["'self'", 'https://cdn.jsdelivr.net'],
    //       },
    //     },
    //   }),
    // );

    const document = SwaggerModule.createDocument(app, getSwaggerConfig());
    app.use(
      '/docs',
      apiReference({
        content: document,
      }),
    );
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
