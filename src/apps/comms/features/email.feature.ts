import { AlFurqanLogger, AppConstants } from '@common/classes';
import { Injectable, NotImplementedException } from '@nestjs/common';
import {
  EmailEventData,
  UserSignupEmailVerificationEmailTemplateInt,
} from '../utilities/types';
import {
  COMMS_LOG_EVENTS,
  EMAIL_DEFAULTS,
  EMAIL_TYPE,
  EMAIL_TEMPLATES,
} from '../utilities/constants';
import {
  EmailTemplateNotDefinedException,
  NodeMailerExceptionException,
} from '../utilities/exceptions';
import { join as joinPath } from 'path';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import handlebars from 'handlebars';
import { EmailOperations } from '../operations';

@Injectable()
export class EmailFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(private readonly email_operations: EmailOperations) {}

  async sendEmail(email_event: EmailEventData) {
    const email_template = await this.getTemplate(email_event?.data?.event);
    if (email_template instanceof EmailTemplateNotDefinedException) {
      this.logger.error(
        COMMS_LOG_EVENTS.EMAIL_TEMPLATE_NOT_DEFINED,
        email_template?.message,
        { email: { event: email_event?.data?.event, to: email_event?.to } },
      );
      return false;
    }

    const compiled = handlebars.compile(email_template);
    let rendered: string;
    if (
      [
        EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION,
        EMAIL_TYPE.USER_RESET_PASSWORD,
      ].includes(email_event?.data?.event)
    ) {
      rendered = compiled({
        appName: 'Al-Furqan',
        currentYear: new Date().getFullYear(),
        logoUrl:
          'https://jaaulwmunuhaexcyebek.supabase.co/storage/v1/object/public/Public-Bucket/Al-Furqan%20Logo-470x470-modified.png',
        supportEmail: 'support@al-furqan.dev',
        userEmail: email_event?.data?.user_email,
        verificationCode: email_event?.data?.otp,
        verificationUrl: email_event?.data?.verification_url,
        expiresIn: email_event?.data?.expires_in,
        userName: email_event?.data?.user_email?.split('@')?.at(0),
      } as UserSignupEmailVerificationEmailTemplateInt);
    } else {
      throw new NotImplementedException();
    }

    const res = this.email_operations.sendEmail({
      to: email_event?.to,
      subject:
        email_event?.subject ??
        EMAIL_DEFAULTS[EMAIL_TYPE.USER_SIGNUP_EMAIL_CONFIRMATION]?.subject ??
        'Al-Furqan',
      html: rendered,
    });

    if (res instanceof NodeMailerExceptionException) {
      this.logger.error(
        COMMS_LOG_EVENTS.FAILED_TO_SEND_EMAIL,
        res?.message,
        res?.data,
        ['email', 'failed'],
      );
      return false;
    }

    return true;
  }

  private async getTemplate(
    event: (typeof EMAIL_TYPE)[keyof typeof EMAIL_TYPE],
  ) {
    const template_name = EMAIL_TEMPLATES[event];
    if (!template_name) {
      return new EmailTemplateNotDefinedException({
        message: 'Email path not defined.',
      });
    }

    const path = joinPath(
      AppConstants.ROOT_DIR,
      'static',
      'email-templates',
      template_name + '.tmp.hbs',
    );
    if (!existsSync(path)) {
      return new EmailTemplateNotDefinedException({
        message: 'Email template not found at defined path.',
      });
    }

    const template = await readFile(path);
    return template?.toString();
  }
}
