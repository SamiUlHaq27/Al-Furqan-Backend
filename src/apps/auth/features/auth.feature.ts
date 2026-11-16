import { Injectable } from '@nestjs/common';
import { AuthJwtTokenPayloadInt, LoginWithPasswordBodyDto } from '../utilities';
import { AuthOperation } from '../operations/auth.ops';
import jwt from 'jsonwebtoken';
import { getSecretValue } from '@common/utilities/helpers';

@Injectable()
export class AuthFeature {
  constructor(private readonly auth_operation: AuthOperation) {}

  async loginWithPassword(credentials: LoginWithPasswordBodyDto) {
    const auth = await this.auth_operation.verifyPasswordLogin(
      credentials?.email,
      credentials?.password,
    );

    if (auth instanceof Error) {
      throw auth;
    }

    const tokens = await this.auth_operation.generateTokens(auth);
    return tokens;
  }
}
