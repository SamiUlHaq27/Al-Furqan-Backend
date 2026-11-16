import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthEntity } from '../entities';
import { AuthJwtTokenPayloadInt, verifyPassword } from '../utilities';
import { getSecretValue } from '@common/utilities/helpers';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthOperation {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly auth_repository: Repository<AuthEntity>,
  ) {}

  async verifyPasswordLogin(email: string, password: string) {
    const auth = await this.auth_repository.findOne({
      where: { email: email },
    });
    if (!auth) {
      return new NotFoundException('User not found.');
    }
    if (!auth?.password || !auth?.enabled_auth_types?.includes('password')) {
      return new ForbiddenException(
        'Login with password is not setup please try resetting password or add password from account security settings.',
      );
    }
    const is_valid_password = verifyPassword(password, auth?.password);
    if (!is_valid_password) {
      return new BadRequestException('Invalid credentials.');
    }

    return auth;
  }

  async generateTokens(auth: AuthEntity) {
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
