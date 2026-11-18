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
  async verifySignupEmailOTP(
    @Body() bd: VerifySignupEmailOTPBodyDto,
  ): Promise<{ success: boolean }> {
    const res = await this.mfa_feature.verifySignupEmailOtp(bd);
    if (res instanceof Error) throw res;
    return { success: res };
  }

  @Post('token/signup-email')
  async verifySignupEmailToken(
    @Body() bd: VerifySignupEmailTokenBodyDto,
  ): Promise<{ success: boolean }> {
    const res = await this.mfa_feature.verifySignupEmailToken(bd);
    if (res instanceof Error) throw res;
    return { success: res };
  }
}
