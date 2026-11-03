import { Module } from '@nestjs/common';
import { RegisterController } from './flows/endpoints';

@Module({
  controllers: [RegisterController],
})
export class AuthModule {}
