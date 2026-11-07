import { Body, Controller, Post } from '@nestjs/common';
import { LoginWithPasswordBodyDto } from '../../utilities';
import { AuthFeature } from '../features';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth_feature: AuthFeature) {}

  @Post('password-login')
  async loginWithPassword(@Body() bd: LoginWithPasswordBodyDto) {
    const res = await this.auth_feature.loginWithPassword(bd);
    return { data: res };
  }
}
