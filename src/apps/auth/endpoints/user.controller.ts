import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Post,
  Req,
  ServiceUnavailableException,
} from '@nestjs/common';
import { UserFeature } from '../features';
import {
  GetUserResBodyDto,
  SaveUserReqBodyDto,
  SaveUserResBodyDto,
} from '../utilities';
import type { AlFurqanRequest } from '@common/utilities/types';

@Controller('user')
export class UserController {
  constructor(private readonly user_feature: UserFeature) {}

  @Get()
  async getUser(@Req() req: AlFurqanRequest): Promise<GetUserResBodyDto> {
    const res = await this.user_feature.getUser(req);

    if (res instanceof NotFoundException) {
      throw res;
    }

    return new SaveUserResBodyDto(res);
  }

  @Post()
  async saveUser(
    @Body() bd: SaveUserReqBodyDto,
    @Req() req: AlFurqanRequest,
  ): Promise<SaveUserResBodyDto> {
    const res = await this.user_feature.saveUser(bd, req);

    if (res instanceof NotFoundException) {
      throw new BadRequestException();
    } else if (res instanceof ServiceUnavailableException) {
      throw res;
    }

    return new SaveUserResBodyDto(res);
  }
}
