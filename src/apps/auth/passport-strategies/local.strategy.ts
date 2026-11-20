import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { AuthFeature } from '../features';
import { PassportStrategyReturnType, PASSPORT_STRATEGIES } from '../utilities';

@Injectable()
export class LocalStrategy extends PassportStrategy(
  Strategy,
  PASSPORT_STRATEGIES.LOCAL,
) {
  constructor(private auth_feature: AuthFeature) {
    super();
  }

  async validate(
    username: string,
    password: string,
  ): Promise<PassportStrategyReturnType> {
    const tokens = await this.auth_feature.loginWithPassword({
      username: username,
      password: password,
    });
    if (tokens instanceof Error) throw tokens;

    return tokens;
  }
}
