import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities';
import { Repository } from 'typeorm';
import { AlFurqanLogger } from '@common/classes';
import { AUTH_LOG_EVENTS } from '@auth';
import { DatabaseException } from '../utilities';

@Injectable()
export class UserOperation {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    @InjectRepository(UserEntity)
    private readonly user_repository: Repository<UserEntity>,
  ) {}

  async getUser(auth_id: number) {
    const user = await this.user_repository.findOne({
      where: { auth: { id: auth_id } },
    });
    if (!user) {
      return new NotFoundException('User not found');
    }

    return user;
  }

  async saveUser(auth_id: number, user: Partial<UserEntity>) {
    let u = await this.user_repository.findOne({
      where: { auth: { id: auth_id } },
    });

    try {
      u = await this.user_repository.save({
        ...u,
        ...user,
        auth: { id: auth_id },
      });
      return u;
    } catch (e) {
      this.logger.error(
        AUTH_LOG_EVENTS.FAILED_TO_SAVE_USER,
        'Failed to save user',
        { user: user, auth_id: auth_id, error: JSON.parse(JSON.stringify(e)) },
      );
      return new DatabaseException({ message: `Failed to save user` });
    }
  }
}
