import { IsNotEmpty, IsString, IsUrl } from 'class-validator';
import { UserEntity } from '../../entities';

export class GetUserResBodyDto {
  data: UserEntity;

  constructor(user: UserEntity) {
    this.data = user;
  }
}

export class SaveUserReqBodyDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUrl()
  profile_picture: string;
}

export class SaveUserResBodyDto extends GetUserResBodyDto {}
