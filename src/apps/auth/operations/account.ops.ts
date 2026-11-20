import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { AuthEntity } from '../entities';
import { InjectRepository } from '@nestjs/typeorm';
import {
  AuthType,
  hashPassword,
  UserAlreadyExistException,
} from '../utilities';

@Injectable()
export class AccountOperation {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly auth_repository: Repository<AuthEntity>,
  ) {}

  async validateUserRegistration(user: { email: string }) {
    const existing_user = await this.auth_repository.findOne({
      where: { email: user?.email },
    });
    if (existing_user) {
      return new UserAlreadyExistException<AuthEntity>({
        message: 'User email already exist',
        data: existing_user,
      });
    }

    return true;
  }

  async saveUserAuth(credentials: { email: string; password: string }) {
    const auth = await this.auth_repository.save({
      email: credentials?.email,
      password: hashPassword(credentials?.password),
      enableAuthType: [],
    });
    return auth;
  }

  async enableAuthType(
    filter: { key: 'id'; value: number } | { key: 'email'; value: string },
    auth_type: AuthType,
  ) {
    const auth = await this.auth_repository.findOne({
      where: { [filter?.key]: filter?.value },
    });
    if (!auth) return new NotFoundException(`User not found.`);

    const new_auth_types = [...(auth?.enabled_auth_types ?? []), auth_type];
    auth.enabled_auth_types = [...new Set(new_auth_types)];
    await this.auth_repository.save(auth);
    return auth;
  }
}
