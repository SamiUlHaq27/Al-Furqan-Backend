import { Body, Controller, Post } from '@nestjs/common';
import {
  RegisterPasswordAccountBodyDto,
  SendResetPasswordEmailBodyDto,
  VerifyResetPasswordOTPBodyDto,
  VerifyResetPasswordTokenBodyDto,
  VerifySignupEmailOTPBodyDto,
  VerifySignupEmailTokenBodyDto,
} from '../utilities';
import { AccountFeature } from '../features';

@Controller('auth/account')
export class AccountController {
  constructor(private readonly account_feature: AccountFeature) {}

  // #region Register Auth
  @Post('password-based')
  async registerPasswordBasedAccount(
    @Body() bd: RegisterPasswordAccountBodyDto,
  ) {
    const res = await this.account_feature.registerPasswordUser(bd);
    if (res instanceof Error) throw res;
    return { success: true };
  }

  @Post('verify-email/otp')
  async verifySignupEmailOTP(
    @Body() bd: VerifySignupEmailOTPBodyDto,
  ): Promise<{ success: boolean }> {
    const res = await this.account_feature.verifySignupEmailOtp(bd);
    if (res instanceof Error) throw res;
    return { success: res };
  }

  @Post('verify-email/token')
  async verifySignupEmailToken(
    @Body() bd: VerifySignupEmailTokenBodyDto,
  ): Promise<{ success: boolean }> {
    const res = await this.account_feature.verifySignupEmailToken(bd);
    if (res instanceof Error) throw res;
    return { success: res };
  }
  // #endregion Register Auth

  // #region Reset Password
  @Post('reset-password/send-email')
  async sendResetPasswordEmail(@Body() bd: SendResetPasswordEmailBodyDto) {
    const res = await this.account_feature.sendResetPasswordEmail(bd?.email);
    if (res instanceof Error) {
      throw res;
    }

    return { success: true };
  }

  @Post('reset-password/otp')
  async verifyResetPasswordOtp(@Body() bd: VerifyResetPasswordOTPBodyDto) {}

  @Post('reset-password/token')
  async verifyResetPasswordToken(@Body() bd: VerifyResetPasswordTokenBodyDto) {}

  @Post('reset-password/current-password')
  async setPasswordWithOldPassword() {}
  // #endregion Reset Password
}
