import { Injectable } from '@nestjs/common';
import { OTPOperation } from '../operations/otp.ops';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { OTPTooManyAttemptsException } from '../../utilities';
import { AlFurqanLogger } from '@common/classes';
import { EMAIL_EVENTS, EmailEventData } from '@comms';

@Injectable()
export class OTPFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    private readonly otp_operation: OTPOperation,
    private readonly event_emmiter: EventEmitter2,
  ) {}

  async sendOTPEmail(user_email: string) {
    const otp = await this.otp_operation.createOTP(user_email);
    if (otp instanceof OTPTooManyAttemptsException) {
      this.logger.error(
        'AUT001',
        'Failed to find new otp code after many tries',
        { user: { email: user_email } },
      );
      return false;
    }
    const verification_link =
      await this.otp_operation.createEmailVerificationLink(
        otp,
        'auth/otp/verify-with-token',
      );

    const event_data: EmailEventData = {
      to: [user_email],
      data: {
        event: 'user.signup_email_confirmation',
        otp: otp?.code,
        verification_url: verification_link,
      },
    };
    this.event_emmiter.emit(EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION, {});
    return true;
  }
}
