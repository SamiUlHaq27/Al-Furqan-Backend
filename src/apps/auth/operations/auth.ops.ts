import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthEntity } from '../entities';
import { AuthJwtTokenPayloadInt } from '../utilities';
import { getSecretValue } from '@common/utilities/helpers';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthOperation {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly auth_repository: Repository<AuthEntity>,
  ) {}

  async getAuth(filters: { email: string } | { id: number }) {
    const auth = await this.auth_repository.findOne({
      where: filters,
    });
    if (!auth) {
      return new NotFoundException('User auth not found.');
    }
    return auth;
  }

  async getOrCreateGoogleAuth(email: string) {
    let auth = await this.auth_repository.findOne({
      where: { email: email },
    });
    if (!auth) {
      auth = await this.auth_repository.save({
        email: email,
        enabled_auth_types: ['google-oauth2'],
      });
    }
    if (!auth?.enabled_auth_types?.includes('google-oauth2')) {
      auth.enabled_auth_types = (auth?.enabled_auth_types || []).concat(
        'google-oauth2',
      );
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
