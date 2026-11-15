import { Injectable } from '@nestjs/common';
import {
  AuthJwtTokenPayloadInt,
  LoginWithPasswordBodyDto,
} from '../../utilities';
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

    const tokens_payload: AuthJwtTokenPayloadInt = { auth_id: auth?.id };
    const access_token = jwt.sign(
      tokens_payload,
      await getSecretValue('JWT_ACCESS_TOKEN_SECRET'),
      { expiresIn: 300 },
    );
    const refresh_token = jwt.sign(
      tokens_payload,
      await getSecretValue('JWT_REFRESH_TOKEN_SECRET'),
      { expiresIn: 600 },
    );

    return { access_token: access_token, refresh_token: refresh_token };
  }
}
