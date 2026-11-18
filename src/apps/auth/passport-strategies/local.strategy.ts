import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { AuthFeature } from '../features';
import { LocalStrategyReturnType } from '../utilities';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private auth_feature: AuthFeature) {
    super();
  }

  async validate(
    username: string,
    password: string,
  ): Promise<LocalStrategyReturnType> {
    const user = await this.auth_feature.loginWithPassword({
      username: username,
      password: password,
    });
    if (user instanceof Error) throw user;

    return user;
  }
}
