import { Module } from '@nestjs/common';
import { AuthController, MFAController, RegisterController } from './endpoints';
import { AuthOperation } from './operations/auth.ops';
import { MFAOperation } from './operations/mfa.ops';
import { AccountOperation } from './operations';
import { AuthFeature, MFAFeature, AccountFeature } from './features';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthEntities } from '@auth';

@Module({
  imports: [TypeOrmModule.forFeature(Object.values(AuthEntities))],
  controllers: [AuthController, MFAController, RegisterController],
  providers: [
    AuthFeature,
    AuthOperation,
    MFAFeature,
    MFAOperation,
    AccountFeature,
    AccountOperation,
  ],
})
export class AuthModule {}
