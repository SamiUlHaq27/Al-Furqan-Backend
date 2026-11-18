import {
  ConflictException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import {
  UnableToCreateUniqueOTP,
  RegisterPasswordAccountBodyDto,
  UserAlreadyExistException,
  TOKEN_PURPOSE,
} from '../utilities';
import { AccountOperation } from '../operations';
import { MFAOperation } from '../operations/mfa.ops';
import { AlFurqanLogger } from '@common/classes';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EMAIL_EVENTS, EmailEventData } from '@comms';

@Injectable()
export class AccountFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    private readonly mfa_operation: MFAOperation,
    private readonly account_operation: AccountOperation,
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
      return  new ConflictException('User already exists.');
    }
    const auth = await this.account_operation.saveUserAuth(user_data);

    /* Sending Email */
    const otp = await this.mfa_operation.createOTP(
      user_data?.email,
      'user_registration',
    );
    if (otp instanceof UnableToCreateUniqueOTP) {
      this.logger.error(
        'AUT001',
        'Failed to find new otp code after many tries',
        { user: { email: user_data?.email } },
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
        event: 'user.signup_email_confirmation',
        otp: otp?.code,
        verification_url: verification_link,
        expires_in: '3 minutes',
        user_email: user_data?.email,
      },
    };
    this.event_emitter.emit(
      EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION,
      event_data,
    );

    return auth;
  }
}
