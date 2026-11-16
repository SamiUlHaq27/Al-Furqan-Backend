import { Body, Controller, Post } from '@nestjs/common';
import {
  VerifySignupEmailOTPBodyDto,
  VerifySignupEmailTokenBodyDto,
} from '../utilities';
import { MFAFeature } from '../features/mfa.feature';

@Controller('auth/mfa')
export class MFAController {
  constructor(private readonly mfa_feature: MFAFeature) {}

  @Post('otp/signup-email')
  async verifySignupEmailOTP(@Body() bd: VerifySignupEmailOTPBodyDto) {
    const res = await this.mfa_feature.verifySignupEmailOtp(bd);
    return { success: res };
  }

  @Post('token/signup-email')
  async verifySignupEmailToken(@Body() bd: VerifySignupEmailTokenBodyDto) {
    const res = await this.mfa_feature.verifySignupEmailToken(bd);
    return { success: res };
  }
}
