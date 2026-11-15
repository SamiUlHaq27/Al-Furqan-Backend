import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from '@common/database';
import { ConfigModule } from '@nestjs/config';
import { ENV_SCHEMA } from '@common/utilities/types/schemas/index.js';
import { AuthModule } from '@auth';
import { MediaModule } from '@media';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CommsModule } from '@comms';

@Module({
  imports: [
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
export class AppModule {}
