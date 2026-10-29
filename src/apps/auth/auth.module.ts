import { Module } from '@nestjs/common';
import { AuthController } from './flows/endpoints';

@Module({
  controllers: [AuthController],
})
export class AuthModule {}
