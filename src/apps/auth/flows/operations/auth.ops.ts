import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthEntity } from '../entities';
import { verifyPassword } from '../../utilities';

@Injectable()
export class AuthOperation {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly auth_repository: Repository<AuthEntity>,
  ) {}

  async verifyPasswordLogin(email: string, password: string) {
    const auth = await this.auth_repository.findOne({
      where: { email: email },
    });
    if (!auth) {
      return new NotFoundException('User not found.');
    }
    if (!auth?.password || !auth?.enabled_auth_types?.includes('password')) {
      return new ForbiddenException(
        'Login with password is not setup please try resetting password or add password from account security settings.',
      );
    }
    const is_valid_password = verifyPassword(password, auth?.password);
    if (!is_valid_password) {
      return new BadRequestException('Invalid credentials.');
    }

    return auth;
  }
}
