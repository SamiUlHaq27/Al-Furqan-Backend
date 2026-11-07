import { Body, Controller, Post } from '@nestjs/common';
import {
  VerifyOTPBodyDto,
  VerifyRegistrationTokenBodyDto,
} from '../../utilities';
import { OTPFeature } from '../features/otp.feature';

@Controller('auth/otp')
export class OTPController {
  constructor(private readonly otp_feature: OTPFeature) {}

  @Post('verify')
  async verifyOTP(@Body() bd: VerifyOTPBodyDto) {
    const res = await this.otp_feature.verifyOTP(bd);
    return { success: res };
  }

  @Post('verify-with-token')
  async verifyOTPWithToken(@Body() bd: VerifyRegistrationTokenBodyDto) {
    const res = await this.otp_feature.verifyLink(bd);
    return { success: res };
  }
}
