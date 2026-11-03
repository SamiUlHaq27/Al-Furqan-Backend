import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { AuthEntity } from '../entities';
import { InjectRepository } from '@nestjs/typeorm';
import { UserAlreadyExistException } from '../../utilities';

@Injectable()
export class RegisterOperation {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly auth_repository: Repository<AuthEntity>,
  ) {}

  async validateUserRegistration(user: { email: string }) {
    const existing_user = await this.auth_repository.findOne({
      where: { email: user?.email },
    });
    if (existing_user)
      return new UserAlreadyExistException({
        message: 'User email already exist',
      });

    return true;
  }
}
