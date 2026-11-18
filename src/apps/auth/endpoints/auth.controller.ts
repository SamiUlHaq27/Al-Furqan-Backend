import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import {
  LocalStrategyReturnType,
  PasswordLoginReqBodyDto,
  PasswordLoginResDto,
} from '../utilities';
import { AuthFeature } from '../features';
import { AuthGuard } from '@nestjs/passport';
import { ApiBody } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth_feature: AuthFeature) {}

  @Post('login')
  @UseGuards(AuthGuard('local'))
  @ApiBody({ type: PasswordLoginReqBodyDto })
  async login(
    @Req() req: Request & { user: LocalStrategyReturnType },
  ): Promise<PasswordLoginResDto> {
    return new PasswordLoginResDto(req.user);
  }
}
