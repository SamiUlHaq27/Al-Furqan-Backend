import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from '@common/database';
import { ConfigModule } from '@nestjs/config';
import { ENV_SCHEMA } from '@common/utilities/types/schemas/index.js';
import { AuthModule } from '@auth';
import { MediaModule } from '@media';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: ENV_SCHEMA,
    }),
    DatabaseModule,
    AuthModule,
    MediaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
