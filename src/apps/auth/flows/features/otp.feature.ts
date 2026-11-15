import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { OTPOperation } from '../operations/otp.ops';
import { EventEmitter2 } from '@nestjs/event-emitter';
import {
  InvalidOTPException,
  OTPExpiredException,
  UserRegistrationJwtPayloadInt,
  OTPTooManyAttemptsException,
  VerifyOTPBodyDto,
  VerifyRegistrationTokenBodyDto,
} from '../../utilities';
import { AlFurqanLogger } from '@common/classes';
import { EMAIL_EVENTS, EmailEventData } from '@comms';
import { RegisterOperation } from '../operations';
import jwt from 'jsonwebtoken';
import { getSecretValue } from '@common/utilities/helpers';

@Injectable()
export class OTPFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    private readonly otp_operation: OTPOperation,
    private readonly register_operation: RegisterOperation,
    private readonly event_emitter: EventEmitter2,
  ) {}

  async sendUserRegistrationOTP(user_email: string) {
    const otp = await this.otp_operation.createOTP(
      user_email,
      'user_registration',
    );
    if (otp instanceof OTPTooManyAttemptsException) {
      this.logger.error(
        'AUT001',
        'Failed to find new otp code after many tries',
        { user: { email: user_email } },
      );
      throw new HttpException(
        'Too many requests',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    const verification_link =
      await this.otp_operation.createEmailVerificationLink(user_email);

    const event_data: EmailEventData = {
      to: [user_email],
      data: {
        event: 'user.signup_email_confirmation',
        otp: otp?.code,
        verification_url: verification_link,
        expires_in: '3 minutes',
        user_email: user_email,
      },
    };
    this.event_emitter.emit(
      EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION,
      event_data,
    );
    return true;
  }

  async verifyOTP(otp: VerifyOTPBodyDto) {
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
    }
    return true;
  }

  async verifyLink(bd: VerifyRegistrationTokenBodyDto) {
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
      return false;
    }
  }
}
