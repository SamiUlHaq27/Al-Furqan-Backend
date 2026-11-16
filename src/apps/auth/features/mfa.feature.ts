import { BadRequestException, Injectable } from '@nestjs/common';
import { MFAOperation } from '../operations/mfa.ops';
import {
  InvalidOTPException,
  OTP_PURPOSE,
  OTPExpiredException,
  VerificationLinkJwtPayloadInt,
  VerifySignupEmailOTPBodyDto,
  VerifySignupEmailTokenBodyDto,
} from '../utilities';
import { AlFurqanLogger } from '@common/classes';
import { AccountOperation } from '../operations';
import jwt from 'jsonwebtoken';
import { getSecretValue } from '@common/utilities/helpers';

@Injectable()
export class MFAFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    private readonly mfa_operation: MFAOperation,
    private readonly register_operation: AccountOperation,
  ) {}

  async verifySignupEmailOtp(otp: VerifySignupEmailOTPBodyDto) {
    if (otp?.purpose !== OTP_PURPOSE.USER_REGISTRATION) {
      throw new BadRequestException('Invalid otp purpose.');
    }

    const is_valid = await this.mfa_operation.verifyOTP(
      otp?.email,
      otp?.code,
      OTP_PURPOSE.USER_REGISTRATION,
    );
    if (
      is_valid instanceof InvalidOTPException ||
      is_valid instanceof OTPExpiredException
    ) {
      throw new BadRequestException(is_valid?.message);
    }

    await this.register_operation.enableAuthType(
      {
        key: 'email',
        value: otp?.email,
      },
      'password',
    );

    return true;
  }

  async verifySignupEmailToken(bd: VerifySignupEmailTokenBodyDto) {
    try {
      const decoded = jwt.verify(
        bd?.jwt,
        await getSecretValue('JWT_VERIFICATION_URL_SECRET'),
      ) as VerificationLinkJwtPayloadInt;
      await this.register_operation.enableAuthType(
        { key: 'email', value: decoded?.email },
        'password',
      );
      return true;
    } catch {
      throw new BadRequestException('Invalid token');
    }
  }
}
