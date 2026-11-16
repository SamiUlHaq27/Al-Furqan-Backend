import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OTPEntity } from '../entities';
import { MoreThan, Repository } from 'typeorm';
import { getRandomValue, getSecretValue } from '@common/utilities/helpers';
import {
  InvalidOTPException,
  OTP_PURPOSE,
  OTPExpiredException,
  UserRegistrationJwtPayloadInt,
  OTPTooManyAttemptsException,
} from '../utilities';
import jwt from 'jsonwebtoken';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EMAIL_EVENTS, EmailEventData } from '@comms';

@Injectable()
export class MFAOperation {
  constructor(
    @InjectRepository(OTPEntity)
    private readonly otp_repository: Repository<OTPEntity>,
    private readonly event_emitter: EventEmitter2,
  ) {}

  async sendUserRegistrationOTP(user_email: string) {
    const otp = await this.createOTP(user_email, 'user_registration');
    if (otp instanceof OTPTooManyAttemptsException) {
      return otp;
    }
    const verification_link =
      await this.createEmailVerificationLink(user_email);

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

  async createOTP(
    target: string,
    purpose: (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE],
  ) {
    let code = getRandomValue(6, { numbers: true });

    let count = 0;
    while (true) {
      {
        if (count > 9) {
          return new OTPTooManyAttemptsException();
        }
        count++;
      }

      const existing = await this.otp_repository.findOne({
        where: {
          code: code,
          expires_at: MoreThan(new Date()),
          status: 'pending',
          target: target,
        },
      });
      if (!existing) break;
    }

    const expires_at = new Date();
    expires_at.setMinutes(expires_at?.getMinutes() + 3);
    const otp = await this.otp_repository.save({
      code: code,
      target: target,
      purpose: purpose,
      status: 'pending',
      expires_at: expires_at,
    });

    return otp;
  }

  async createEmailVerificationLink(email: string) {
    const payload: UserRegistrationJwtPayloadInt = {
      email: email,
    };
    const token = jwt.sign(
      payload,
      await getSecretValue('JWT_VERIFICATION_URL_SECRET'),
      { expiresIn: 180 },
    );

    return `${await getSecretValue('WEBSITE_BASE_URL')}/${await getSecretValue('WEBSITE_VERIFICATION_LINK_PATH')}?token=${token}`;
  }

  async verifyOTP(
    email: string,
    code: string,
    purpose: (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE],
  ) {
    const otp = await this.otp_repository.findOne({
      where: {
        code: code,
        target: email,
        purpose: purpose,
      },
    });
    if (!otp) return new InvalidOTPException({ message: 'Invalid OTP' });
    if (new Date() > otp?.expires_at)
      return new OTPExpiredException({ message: 'OTP expired' });
    otp.status = 'claimed';
    await this.otp_repository.save(otp);

    return true;
  }
}
