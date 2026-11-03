import { AlFurqanLogger } from '@common/classes';
import { Injectable } from '@nestjs/common';
import { EmailEventData } from '../../utilities/types';
import {
  EMAIL_DEFAULTS,
  EMAIL_EVENTS,
  EMAIL_TEMPLATES,
} from '../../utilities/constants';
import {
  EmailTemplateNotDefinedException,
  NodeMailerExceptionException,
} from '../../utilities/exceptions';
import { join as joinPath } from 'path';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { compile } from 'handlebars';
import { EmailOperations } from '../operations';

@Injectable()
export class EmailFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(private readonly email_operations: EmailOperations) {}

  async sendEmail(email_event: EmailEventData) {
    const email_template = await this.getTemplate(email_event?.data?.event);
    if (email_template instanceof EmailTemplateNotDefinedException) {
      this.logger.error('COM001', email_template?.message, {
        email: { event: email_event?.data?.event, to: email_event?.to },
      });
      return false;
    }

    const compiled = compile(email_template);
    const rendered = compiled(email_event?.data);
    const res = this.email_operations.sendEmail({
      to: email_event?.to,
      subject:
        EMAIL_DEFAULTS[EMAIL_EVENTS.USER_SIGNUP_EMAIL_CONFIRMATION].subject,
      html: rendered,
    });

    if (res instanceof NodeMailerExceptionException) {
      this.logger.error('COM002', res?.message, res?.data, ['email', 'failed']);
      return false;
    }

    return true;
  }

  private async getTemplate(
    event: (typeof EMAIL_EVENTS)[keyof typeof EMAIL_EVENTS],
  ) {
    const template_name = EMAIL_TEMPLATES[event];
    if (!template_name) {
      return new EmailTemplateNotDefinedException({
        message: 'Email path not defined.',
      });
    }

    const path = joinPath('email-templates', template_name + '.tmp.hbs');
    if (!existsSync(path)) {
      return new EmailTemplateNotDefinedException({
        message: 'Email template not found at defined path.',
      });
    }

    const template = await readFile(path);
    return template?.toString();
  }
}
