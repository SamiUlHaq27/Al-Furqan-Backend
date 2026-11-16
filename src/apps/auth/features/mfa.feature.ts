import { BadRequestException, Injectable } from '@nestjs/common';
import { MFAOperation } from '../operations/mfa.ops';
import {
  InvalidOTPException,
  OTPExpiredException,
  UserRegistrationJwtPayloadInt,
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
    private readonly otp_operation: MFAOperation,
    private readonly register_operation: AccountOperation,
  ) {}

  async verifySignupEmailOtp(otp: VerifySignupEmailOTPBodyDto) {
    const is_valid = await this.otp_operation.verifyOTP(
      otp?.email,
      otp?.code,
      otp?.purpose,
    );

    if (
      is_valid instanceof InvalidOTPException ||
      is_valid instanceof OTPExpiredException
    ) {
      throw new BadRequestException(is_valid?.message);
    }

    if (otp?.purpose === 'user_registration') {
      await this.register_operation.enableAuthType(
        {
          key: 'email',
          value: otp?.email,
        },
        'password',
      );
    } else {
      throw new BadRequestException('Invalid OTP');
    }
    return true;
  }

  async verifySignupEmailToken(bd: VerifySignupEmailTokenBodyDto) {
    try {
      const decoded = jwt.verify(
        bd?.jwt,
        await getSecretValue('JWT_VERIFICATION_URL_SECRET'),
      ) as UserRegistrationJwtPayloadInt;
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
