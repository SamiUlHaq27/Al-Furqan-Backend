import { Strategy } from 'passport-google-oauth20';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { AuthFeature } from '../features';
import {
  GoogleOAuth2Profile,
  PASSPORT_STRATEGIES,
  PassportStrategyReturnType,
} from '../utilities';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleStrategy extends PassportStrategy(
  Strategy,
  PASSPORT_STRATEGIES.GOOGLE_OAUTH2,
) {
  constructor(
    private readonly auth_feature: AuthFeature,
    private readonly config_service: ConfigService,
  ) {
    const clientID = config_service.get<string>('GOOGLE_OAUTH2_CLIENT_ID');
    const clientSecret = config_service.get<string>(
      'GOOGLE_OAUTH2_CLIENT_SECRET',
    );
    const callbackURL = config_service.get<string>(
      'GOOGLE_OAUTH2_CALLBACK_URL',
    );
    if (!clientID || !clientSecret || !callbackURL) {
      throw new Error(
        `Could not get google oauth2 client secret value for ${clientID && '"client id"'} ${clientSecret && '"client secret"'} ${callbackURL && '"callback url"'}`,
      );
    }

    super({
      clientID,
      clientSecret,
      callbackURL,
      scope: ['profile', 'email'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: GoogleOAuth2Profile,
  ): Promise<PassportStrategyReturnType> {
    const tokens = await this.auth_feature.loginOrSignupWithGoogle(
      profile?._json?.email,
    );
    return tokens;
  }
}
