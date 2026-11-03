import { Body, Controller, Post } from '@nestjs/common';
import { SendOTPEmailBodyDto } from '../../utilities';

@Controller('auth/otp')
export class OTPController {
  @Post('otp/send')
  async sendOTPEmail(@Body() bd: SendOTPEmailBodyDto) {}
}
