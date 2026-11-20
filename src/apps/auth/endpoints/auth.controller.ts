import { Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import {
  GoogleAuthenticateReqQueryDto,
  PassportStrategyReturnType,
  PASSPORT_STRATEGIES,
  PasswordLoginReqBodyDto,
  LoginResBodyDto,
} from '../utilities';
import { AuthFeature } from '../features';
import { AuthGuard } from '@nestjs/passport';
import { ApiBody } from '@nestjs/swagger';
import { success } from 'zod';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth_feature: AuthFeature) {}

  @Post('login')
  @UseGuards(AuthGuard(PASSPORT_STRATEGIES.LOCAL))
  @ApiBody({ type: PasswordLoginReqBodyDto })
  async signinWithPassword(
    @Req() req: Request & { user: PassportStrategyReturnType },
  ): Promise<LoginResBodyDto> {
    return new LoginResBodyDto(req?.user);
  }

  @Get('google')
  @UseGuards(AuthGuard(PASSPORT_STRATEGIES.GOOGLE_OAUTH2))
  async signinWithGoogle() {
    return;
  }

  @Get('google/callback')
  @UseGuards(AuthGuard(PASSPORT_STRATEGIES.GOOGLE_OAUTH2))
  async signinWithGoogleCallback(
    @Query() qry: GoogleAuthenticateReqQueryDto,
    @Req() req: Request & { user: PassportStrategyReturnType },
  ): Promise<LoginResBodyDto> {
    return new LoginResBodyDto(req?.user);
  }
}
