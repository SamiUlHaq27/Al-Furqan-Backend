import { Module } from '@nestjs/common';
import {
  AuthController,
  OTPController,
  RegisterController,
} from './flows/endpoints';
import { AuthOperation } from './flows/operations/auth.ops';
import { OTPOperation } from './flows/operations/otp.ops';
import { RegisterOperation } from './flows/operations';
import { AuthFeature, OTPFeature, RegisterFeature } from './flows/features';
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
