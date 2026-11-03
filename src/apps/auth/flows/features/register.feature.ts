import { Injectable } from '@nestjs/common';
import { RegisterPasswordAccountBodyDto } from '../../utilities';

@Injectable()
export class RegisterFeature {
  async registerPasswordUser(user_data: RegisterPasswordAccountBodyDto) {}
}
