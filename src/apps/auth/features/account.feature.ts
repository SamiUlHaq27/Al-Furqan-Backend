import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import {
  UnableToCreateUniqueOTP,
  RegisterPasswordAccountBodyDto,
  UserAlreadyExistException,
  TOKEN_PURPOSE,
  AUTH_LOG_EVENTS,
  InvalidOTPException,
  OTP_PURPOSE,
  OTPExpiredException,
  VerificationLinkJwtPayloadInt,
  VerifySignupEmailOTPBodyDto,
  VerifySignupEmailTokenBodyDto,
} from '../utilities';
import { AccountOperation, AuthOperation, MFAOperation } from '../operations';
import { AlFurqanLogger } from '@common/classes';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EMAIL_TYPE, EmailEventData } from '@comms';
import { APP_EVENTS, getSecretValue } from '@common/utilities';
import jwt from 'jsonwebtoken';

@Injectable()
export class AccountFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    private readonly account_operation: AccountOperation,
    private readonly auth_operation: AuthOperation,
    private readonly mfa_operation: MFAOperation,
    private readonly event_emitter: EventEmitter2,
  ) {}

  async registerPasswordUser(user_data: RegisterPasswordAccountBodyDto) {
    /* Saving Auh */
    const is_valid = await this.account_operation.validateUserRegistration({
      email: user_data?.email,
    });
    if (
      is_valid instanceof UserAlreadyExistException &&
      is_valid?.data?.enabled_auth_types?.length
    ) {
      return new ConflictException('User already exists.');
    }
    const auth = await this.account_operation.saveUserAuth(user_data);

    /* Sending Email */
    const otp = await this.mfa_operation.createOTP(
      user_data?.email,
      'user_registration',
    );
    if (otp instanceof UnableToCreateUniqueOTP) {
      this.logger.error(
        AUTH_LOG_EVENTS.TOO_MANY_OTP_TRIES,
        'Failed to find new otp code after many tries',
        { user: { email: user_data?.email } },
        ['send-signup-email-otp'],
      );
      return new ServiceUnavailableException('Failed to create otp.');
    }

    const verification_link =
      await this.mfa_operation.createEmailVerificationLink({
        purpose: TOKEN_PURPOSE.USER_REGISTRATION,
        email: user_data?.email,
      });

    const event_data: EmailEventData = {
      to: [user_data?.email],
      data: {
        event: EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION,
        otp: otp?.code,
        verification_url: verification_link,
        expires_in: '3 minutes',
        user_email: user_data?.email,
      },
    };
    this.event_emitter.emit(
      EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION,
      event_data,
    );

    return auth;
  }

  async verifySignupEmailOtp(otp: VerifySignupEmailOTPBodyDto) {
    if (otp?.purpose !== OTP_PURPOSE.USER_REGISTRATION) {
      return new BadRequestException('Invalid otp purpose.');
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
      return new BadRequestException(is_valid?.message);
    }

    const res = await this.account_operation.enableAuthType(
      {
        key: 'email',
        value: otp?.email,
      },
      'password',
    );
    if (res instanceof NotFoundException) {
      this.logger.error(
        AUTH_LOG_EVENTS.USER_NOT_FOUND_WITH_OTP_EMAIL,
        `The user not found with OTP email ${otp?.email}.`,
      );
      return new BadRequestException('Invalid OTP');
    }

    return true;
  }

  async verifySignupEmailToken(bd: VerifySignupEmailTokenBodyDto) {
    try {
      const decoded = jwt.verify(
        bd?.jwt,
        await getSecretValue('JWT_VERIFICATION_URL_SECRET'),
      ) as VerificationLinkJwtPayloadInt;
      await this.account_operation.enableAuthType(
        { key: 'email', value: decoded?.email },
        'password',
      );
      return true;
    } catch {
      return new BadRequestException('Invalid token');
    }
  }

  async sendResetPasswordEmail(email: string) {
    const user = await this.auth_operation.getAuth({ email: email });
    if (user instanceof NotFoundException) {
      return user;
    }

    const otp_count = await this.mfa_operation.otpSentInLast(user?.email, 30);
    if (otp_count >= 3) {
      return new ServiceUnavailableException('OTP limit reached');
    }

    const otp = await this.mfa_operation.createOTP(
      user?.email,
      OTP_PURPOSE.RESET_PASSWORD,
    );
    if (otp instanceof UnableToCreateUniqueOTP) {
      this.logger.error(
        AUTH_LOG_EVENTS.TOO_MANY_OTP_TRIES,
        'Failed to find new otp code after many tries',
        { user: { email: user?.email } },
        ['send-reset-password-email-otp'],
      );
      return new ServiceUnavailableException('Failed to create otp.');
    }
    const verification_link =
      await this.mfa_operation.createEmailVerificationLink({
        purpose: TOKEN_PURPOSE.RESET_PASSWORD,
        email: user?.email,
      });

    const event_data: EmailEventData = {
      to: [user?.email],
      data: {
        event: EMAIL_TYPE.USER_RESET_PASSWORD,
        otp: otp?.code,
        verification_url: verification_link,
        expires_in: '3 minutes',
        user_email: user?.email,
      },
    };
    this.event_emitter.emit(APP_EVENTS.SEND_EMAIL, event_data);

    return true;
  }
}
