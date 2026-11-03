import { Body, Controller, Post } from '@nestjs/common';
import { RegisterPasswordAccountBodyDto } from '../../utilities';

@Controller('auth/register')
export class RegisterController {
  @Post('password-based')
  async registerPasswordBasedAccount(
    @Body() bd: RegisterPasswordAccountBodyDto,
  ) {}
}
