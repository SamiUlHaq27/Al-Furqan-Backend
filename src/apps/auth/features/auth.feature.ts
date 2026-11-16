import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LoginWithPasswordBodyDto, verifyPassword } from '../utilities';
import { AuthOperation } from '../operations/auth.ops';

@Injectable()
export class AuthFeature {
  constructor(private readonly auth_operation: AuthOperation) {}

  async loginWithPassword(credentials: LoginWithPasswordBodyDto) {
    const auth = await this.auth_operation.getAuth(credentials?.email);
    if (auth instanceof NotFoundException) {
      throw auth;
    }
    if (!auth?.password || !auth?.enabled_auth_types?.includes('password')) {
      throw new ForbiddenException(
        'Login with password is not setup please try resetting password or add password from account security settings.',
      );
    }
    const is_valid_password = verifyPassword(credentials?.password, auth?.password);
    if (!is_valid_password) {
      return new BadRequestException('Invalid credentials.');
    }

    const tokens = await this.auth_operation.generateTokens(auth);
    return tokens;
  }
}
