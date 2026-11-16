import { Module } from '@nestjs/common';
import { AuthController, OTPController, RegisterController } from './endpoints';
import { AuthOperation } from './operations/auth.ops';
import { OTPOperation } from './operations/otp.ops';
import { RegisterOperation } from './operations';
import { AuthFeature, OTPFeature, RegisterFeature } from './features';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthEntities } from '@auth';

@Module({
  imports: [TypeOrmModule.forFeature(Object.values(AuthEntities))],
  controllers: [AuthController, OTPController, RegisterController],
  providers: [
    AuthFeature,
    AuthOperation,
    OTPFeature,
    OTPOperation,
    RegisterFeature,
    RegisterOperation,
  ],
})
export class AuthModule {}
