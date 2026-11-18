import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PasswordLoginReqBodyDto, verifyPassword } from '../utilities';
import { AuthOperation } from '../operations/auth.ops';

@Injectable()
export class AuthFeature {
  constructor(private readonly auth_operation: AuthOperation) {}

  async loginWithPassword(credentials: PasswordLoginReqBodyDto) {
    const auth = await this.auth_operation.getAuth(credentials?.username);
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
    return tokens;
  }

  async loginOrSignupWithGoogle(email: string) {
    const auth = await this.auth_operation.getOrCreateGoogleAuth(email);
    const tokens = await this.auth_operation.generateTokens(auth);
    return tokens;
  }
}
