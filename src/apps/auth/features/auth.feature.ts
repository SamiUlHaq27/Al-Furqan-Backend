import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DatabaseException,
  GoogleOAuth2Profile,
  PassportStrategyReturnType,
  PasswordLoginReqBodyDto,
  verifyPassword,
} from '../utilities';
import { AuthOperation, UserOperation } from '../operations';

@Injectable()
export class AuthFeature {
  constructor(
    private readonly auth_operation: AuthOperation,
    private readonly user_operation: UserOperation,
  ) {}

  async loginWithPassword(
    credentials: PasswordLoginReqBodyDto,
  ) {
    const auth = await this.auth_operation.getAuth({
      email: credentials?.username,
    });
    if (auth instanceof NotFoundException) {
      return auth;
    }
    if (!auth?.password || !auth?.enabled_auth_types?.includes('password')) {
      return new ForbiddenException(
        'Login with password is not setup please try resetting password or add password from account security settings.',
      );
    }
    const is_valid_password = verifyPassword(
      credentials?.password,
      auth?.password,
    );
    if (!is_valid_password) {
      return new BadRequestException('Invalid credentials.');
    }

    const tokens = await this.auth_operation.generateTokens(auth);
    const res: PassportStrategyReturnType = tokens;

    let existing_user = await this.user_operation.getUser(auth?.id);
    if (!(existing_user instanceof NotFoundException)) {
      res.user = {
        name: existing_user?.name,
        profile_picture: existing_user?.profile_picture,
      };
    }

    return res;
  }

  async loginOrSignupWithGoogle(
    profile: GoogleOAuth2Profile,
  ): Promise<PassportStrategyReturnType> {
    const auth = await this.auth_operation.getOrCreateGoogleAuth(
      profile?._json?.email,
    );
    const tokens = await this.auth_operation.generateTokens(auth);
    const res: PassportStrategyReturnType = tokens;

    let existing_user = await this.user_operation.getUser(auth?.id);
    if (!(existing_user instanceof NotFoundException)) {
      res.user = {
        name: existing_user?.name,
        profile_picture: existing_user?.profile_picture,
      };
    } else {
      let new_user = await this.user_operation.saveUser(auth?.id, {
        name: profile?._json?.name,
        profile_picture: profile?._json?.picture,
      });
      if (!(new_user instanceof DatabaseException)) {
        res.user = {
          name: new_user?.name,
          profile_picture: new_user?.profile_picture,
        };
      }
    }

    return res;
  }
}
