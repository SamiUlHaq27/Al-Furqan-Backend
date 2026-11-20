import { Body, Controller, Post } from '@nestjs/common';
import { RegisterPasswordAccountBodyDto } from '../utilities';
import { AccountFeature } from '../features';

@Controller('auth/account')
export class RegisterController {
  constructor(private readonly account_feature: AccountFeature) {}

  @Post('password-based')
  async registerPasswordBasedAccount(
    @Body() bd: RegisterPasswordAccountBodyDto,
  ) {
    const res = await this.account_feature.registerPasswordUser(bd);
    if (res instanceof Error) throw res;
    return { success: true };
  }
}
