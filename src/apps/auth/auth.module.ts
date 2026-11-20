import { Module } from '@nestjs/common';
import {
  AuthController,
  MFAController,
  AccountController,
  UserController,
} from './endpoints';
import { AuthOperation } from './operations/auth.ops';
import { MFAOperation } from './operations/mfa.ops';
import { AccountOperation, UserOperation } from './operations';
import {
  AuthFeature,
  MFAFeature,
  AccountFeature,
  UserFeature,
} from './features';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthEntities } from '@auth';
import { PassportModule } from '@nestjs/passport';
import { GoogleStrategy, LocalStrategy } from './passport-strategies';

@Module({
  imports: [
    TypeOrmModule.forFeature(Object.values(AuthEntities)),
    PassportModule,
  ],
  controllers: [
    AuthController,
    MFAController,
    AccountController,
    UserController,
  ],
  providers: [
    AuthFeature,
    AuthOperation,
    MFAFeature,
    MFAOperation,
    AccountFeature,
    AccountOperation,
    UserFeature,
    UserOperation,
    LocalStrategy,
    GoogleStrategy,
  ],
})
export class AuthModule {}
