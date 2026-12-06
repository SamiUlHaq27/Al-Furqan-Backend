import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { DatabaseModule } from '@common/database';
import { ConfigModule } from '@nestjs/config';
import { AUTH_PUBLIC_ROUTES, AuthModule } from '@auth';
import { MediaModule } from '@media';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CommsModule } from '@comms';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ENV_SCHEMA } from '@common/utilities/types/schemas';
import { JwtMiddleware } from '@common/policies';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join as joinPath } from 'path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: joinPath(import.meta.dirname, 'public'),
      serveRoot: "/public"
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: ENV_SCHEMA,
    }),
    EventEmitterModule.forRoot(),
    DatabaseModule,
    AuthModule,
    CommsModule,
    MediaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware)
      .exclude(
        ...AUTH_PUBLIC_ROUTES,
        { path: '', method: RequestMethod.GET },
        { path: 'public/*path', method: RequestMethod.ALL },
      )
      .forRoutes('*path');
  }
}
