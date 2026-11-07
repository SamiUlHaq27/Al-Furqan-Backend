import { Body, Controller, Post } from '@nestjs/common';
import { RegisterPasswordAccountBodyDto } from '../../utilities';
import { RegisterFeature } from '../features';

@Controller('auth/register')
export class RegisterController {
  constructor(private readonly register_feature: RegisterFeature) {}

  @Post('password-based')
  async registerPasswordBasedAccount(
    @Body() bd: RegisterPasswordAccountBodyDto,
  ) {
    await this.register_feature.registerPasswordUser(bd);
    return { success: true };
  }
}
