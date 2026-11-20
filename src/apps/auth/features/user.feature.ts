import {
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DatabaseException, SaveUserReqBodyDto } from '../utilities';
import { AuthOperation, UserOperation } from '../operations';
import { AlFurqanRequest } from '@common/utilities/types';

@Injectable()
export class UserFeature {
  constructor(
    private readonly user_operation: UserOperation,
    private readonly auth_operation: AuthOperation,
  ) {}

  async getUser(req: AlFurqanRequest) {
    const user = await this.user_operation.getUser(req?.user?.auth_id);
    return user;
  }

  async saveUser(bd: SaveUserReqBodyDto, req: AlFurqanRequest) {
    const auth = await this.auth_operation.getAuth({ id: req?.user?.auth_id });
    if (auth instanceof NotFoundException) {
      return auth;
    }

    const user = await this.user_operation.saveUser(auth?.id, bd);
    if (user instanceof DatabaseException) {
      return new ServiceUnavailableException('Failed to save user');
    }

    return user;
  }
}
